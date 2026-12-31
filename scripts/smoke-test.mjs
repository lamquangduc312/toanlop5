/**
 * Smoke Test tự động bằng trình duyệt thật (Chrome / Edge qua playwright-core):
 *  - Chạy `vite preview` trên bản vừa build (dist/)
 *  - Kiểm tra không trắng trang, 0 lỗi console/pageerror, không tràn ngang ở iPad dọc (820x1180) & ngang (1180x820)
 *  - Bấm thử qua các môn chính và các tab Tiếng Anh (Học thuộc, Đánh vần, Luyện phản xạ, Làm đề, Chủ đề, Tiến bộ)
 */
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const PORT = 4173;
const URL = `http://127.0.0.1:${PORT}/`;

function findBrowserExecutable() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ];
  return candidates.find((p) => existsSync(p));
}

async function waitForServer(timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(URL);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Không khởi động được vite preview tại ${URL} sau ${timeoutMs}ms`);
}

async function assertCleanView(page, label) {
  const res = await page.evaluate(() => {
    const root = document.getElementById('root');
    const vw = document.documentElement.clientWidth;
    const scrollW = document.documentElement.scrollWidth;
    const textLen = (root?.innerText ?? '').trim().length;
    const btnCount = document.querySelectorAll('button').length;
    return { vw, scrollW, textLen, btnCount };
  });
  if (res.textLen === 0 || res.btnCount === 0) {
    throw new Error(`[${label}] Màn hình bị trắng hoặc không hiển thị nội dung (textLen=${res.textLen}, btnCount=${res.btnCount})`);
  }
  if (res.scrollW > res.vw + 1) {
    throw new Error(`[${label}] Bị tràn ngang trên iPad: scrollWidth=${res.scrollW} > clientWidth=${res.vw}`);
  }
}

const executablePath = findBrowserExecutable();
if (!executablePath) {
  console.error('❌ Không tìm thấy Chrome hoặc Edge trên máy để chạy smoke test.');
  process.exit(1);
}

const viteBin = join(process.cwd(), 'node_modules', 'vite', 'bin', 'vite.js');
const preview = spawn(process.execPath, [viteBin, 'preview', '--port', String(PORT), '--strictPort', '--host', '127.0.0.1'], {
  stdio: 'pipe',
});

let browser;
try {
  await waitForServer();
  browser = await chromium.launch({ executablePath, headless: true });

  const errors = [];
  const context = await browser.newContext({ viewport: { width: 820, height: 1180 } });
  const page = await context.newPage();

  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const txt = msg.text();
      // Bỏ qua lỗi mạng Firebase khi offline/sandbox nếu có
      if (!txt.includes('ERR_NAME_NOT_RESOLVED') && !txt.includes('Failed to fetch')) {
        errors.push(`console.error: ${txt}`);
      }
    }
  });

  // 1. Trang chủ (mặc định Toán) ở iPad dọc 820x1180
  await page.goto(URL, { waitUntil: 'networkidle' });
  await assertCleanView(page, 'Trang chủ (820x1180)');

  // 2. Chuyển sang Tiếng Anh (TA)
  await page.getByRole('tab', { name: /TA|Tiếng Anh/i }).click();
  await page.waitForTimeout(150);
  await assertCleanView(page, 'Tiếng Anh – Học thuộc (820x1180)');

  // 3. Chuyển sang tab Đánh vần và thử các nhóm quy tắc
  await page.getByRole('button', { name: /Đánh vần/i }).click();
  await page.waitForTimeout(150);
  await assertCleanView(page, 'Tiếng Anh – Đánh vần (820x1180)');

  await page.getByRole('button', { name: /Nguyên âm nhấn/i }).click();
  await page.waitForTimeout(100);
  await assertCleanView(page, 'Đánh vần – Nguyên âm nhấn (820x1180)');

  // 4. Bấm Luyện phản xạ vào làm thử 1 câu rồi thoát
  await page.getByRole('button', { name: /Luyện phản xạ/i }).click();
  await page.waitForTimeout(150);
  await assertCleanView(page, 'Luyện phản xạ Phát âm (820x1180)');
  await page.getByRole('button', { name: /Quay lại|Dừng/i }).first().click();
  await page.waitForTimeout(150);

  // 5. Chuyển qua các tab Làm đề, Chủ đề, Tiến bộ
  for (const tabName of ['Làm đề', 'Chủ đề', 'Tiến bộ']) {
    await page.getByRole('button', { name: new RegExp(tabName, 'i') }).first().click();
    await page.waitForTimeout(120);
    await assertCleanView(page, `Tiếng Anh – ${tabName} (820x1180)`);
  }

  // 6. Kiểm tra iPad ngang 1180x820 trên tab Đánh vần
  await page.setViewportSize({ width: 1180, height: 820 });
  await page.getByRole('button', { name: /Đánh vần/i }).click();
  await page.waitForTimeout(150);
  await assertCleanView(page, 'Tiếng Anh – Đánh vần (1180x820)');

  // 7. Chuyển nhanh sang Tiếng Việt để chắc chắn không hỏng môn khác
  await page.getByRole('tab', { name: /TV|Tiếng Việt/i }).click();
  await page.waitForTimeout(150);
  await assertCleanView(page, 'Tiếng Việt (1180x820)');

  if (errors.length > 0) {
    throw new Error(`Phát hiện ${errors.length} lỗi khi chạy trình duyệt:\n - ${errors.join('\n - ')}`);
  }

  console.log('✅ Smoke test trình duyệt đạt: 0 lỗi console/runtime, hiển thị đầy đủ, không tràn ngang (820×1180 & 1180×820).');
} finally {
  await browser?.close();
  preview.kill();
}
