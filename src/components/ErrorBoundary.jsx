import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // You can also log the error to an error reporting service
    console.error("3D Component crashed gracefully captured by ErrorBoundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return this.props.fallback || (
        <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-slate-900/50 backdrop-blur-md border border-white/10 text-center w-full h-[400px]">
          <div className="text-4xl mb-4">✨</div>
          <h4 className="text-lg font-bold text-cyan-300 font-cascadia mb-2">Interactive 3D Experience Offline</h4>
          <p className="text-sm text-slate-400 font-cascadia max-w-sm">Your graphics driver or network did not load the 3D model, but the rest of the experience is fully active!</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
