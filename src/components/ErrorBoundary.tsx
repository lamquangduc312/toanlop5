import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/** Bắt lỗi runtime ở mọi màn hình để không bao giờ bị trắng trang im lặng */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="grid min-h-screen place-items-center p-4">
        <div className="card max-w-lg space-y-4 border-2 border-rose-200 p-6 text-center">
          <p className="text-4xl" aria-hidden>
            🛠️
          </p>
          <h1 className="font-display text-2xl font-extrabold text-slate-800">Trang gặp sự cố hiển thị</h1>
          <p className="rounded-xl bg-rose-50 p-3 text-left font-mono text-xs text-rose-700 break-words">
            {this.state.error.message || 'Lỗi không xác định'}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => window.location.reload()} className="btn btn-indigo px-5 py-2.5 text-base">
              🔄 Tải lại trang
            </button>
          </div>
        </div>
      </div>
    );
  }
}
