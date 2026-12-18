import { spaceQueryClient } from "@hatch/space-sdk/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { Component, StrictMode, type ErrorInfo, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./theme.css";

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(_error: Error, _info: ErrorInfo) {}

  override render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-dvh w-screen flex-col items-center justify-center gap-3 bg-[#020308] px-6 text-center text-[#f3f4f6]">
          <p className="font-display text-base font-extrabold text-white">
            Peta 3D gagal dimuat di browser ini.
          </p>
          <p className="max-w-sm text-xs leading-relaxed text-[#9ca3af]">
            Pastikan WebGL aktif atau coba muat ulang halaman untuk memulihkan tampilan.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="font-display mt-1 rounded-full bg-[#e8e2d4] px-4 py-2 text-xs font-bold text-[#0b0d14] transition hover:brightness-110"
          >
            Muat Ulang Halaman
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.querySelector<HTMLElement>("[data-generated-space-root]");
if (!rootEl) {
  throw new Error("missing generated space root element");
}

createRoot(rootEl).render(
  <StrictMode>
    <AppErrorBoundary>
      <QueryClientProvider client={spaceQueryClient}>
        <div className="hatch-space-root" data-hatch-space-root>
          <App />
        </div>
      </QueryClientProvider>
    </AppErrorBoundary>
  </StrictMode>,
);
