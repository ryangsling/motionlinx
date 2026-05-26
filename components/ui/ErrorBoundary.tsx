"use client";

import { Component } from "react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex min-h-[200px] items-center justify-center">
            <div className="border border-white/10 bg-endfield-surface px-6 py-4">
              <p className="font-mono text-[11px] text-accent-orange">
                ! RUNTIME ERROR — CHECK CONSOLE
              </p>
            </div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
