import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'حدث خطأ غير متوقع في التطبيق',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('App ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="h-full w-full bg-[#000000] text-white flex flex-col items-center justify-center p-6 text-center select-none"
        >
          <div className="bg-[#181b21] border border-[#2a2f3a] rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#ef5350]/15 text-[#ef5350] flex items-center justify-center text-xl font-bold">
              !
            </div>
            <h2 className="text-base font-bold text-white">تعذر إكمال العملية</h2>
            <p className="text-xs text-[#8e9aa8] leading-relaxed break-words">
              حدث خطأ أثناء الاتصال أو عرض البيانات. يمكنك إعادة تحميل التطبيق للمتابعة.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full py-2.5 bg-[#1976d2] hover:bg-[#1565c0] text-white font-bold rounded-xl text-xs cursor-pointer transition-colors"
            >
              إعادة التحميل
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
