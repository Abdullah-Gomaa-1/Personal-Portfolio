import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  handleReload = () => {
    window.location.reload();
  };

  handleReset = () => {
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      const isAr =
        typeof document !== "undefined" &&
        document.documentElement.lang === "ar";

      return (
        <div
          dir={isAr ? "rtl" : "ltr"}
          className="min-h-dvh w-full px-6 py-12 bg-bg-primary text-text-primary flex items-center justify-center"
        >
          <div className="glass-panel w-full max-w-xl rounded-card border border-glass-rim p-6 sm:p-8 space-y-5">
            <p className="font-mono text-xs uppercase tracking-widest text-danger">
              {isAr ? "خطأ أثناء التشغيل" : "RUNTIME ERROR"}
            </p>

            <h1 className="text-section-title font-bold text-text-primary">
              {isAr
                ? "تعذر عرض الصفحة بالشكل المعتاد"
                : "Something went wrong while rendering"}
            </h1>

            <p className="text-body text-text-muted leading-relaxed">
              {isAr
                ? "حدث خطأ غير متوقع في الواجهة. يمكنك إعادة المحاولة أو تحديث الصفحة."
                : "An unexpected UI error occurred. You can retry the view or reload the page."}
            </p>

            <pre
              dir="ltr"
              className="p-4 rounded-btn bg-bg-surface border border-border-subtle font-mono text-xs text-text-muted whitespace-pre-wrap break-words text-start overflow-x-auto"
            >
              {String(this.state.error?.message || this.state.error)}
            </pre>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={this.handleReload}
                className="px-5 py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-semibold text-nav transition-colors cursor-pointer"
              >
                {isAr ? "تحديث الصفحة" : "Reload Page"}
              </button>

              <button
                type="button"
                onClick={this.handleReset}
                className="px-5 py-2.5 rounded-btn bg-bg-surface hover:bg-card-hover border border-border-subtle text-text-primary text-nav transition-colors cursor-pointer"
              >
                {isAr ? "إعادة المحاولة" : "Try Again"}
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;