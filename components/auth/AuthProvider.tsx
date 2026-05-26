"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { AuthModal, type AuthMode } from "./AuthModal";
import type { PublicUser } from "./types";

interface AuthDialogCtx {
  open: (mode: AuthMode) => void;
  close: () => void;
}

const Ctx = createContext<AuthDialogCtx | null>(null);

export function useAuthDialog() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuthDialog must be used inside <AuthProvider>");
  return v;
}

interface AuthProviderProps {
  user: PublicUser | null;
  children: React.ReactNode;
}

export function AuthProvider({ user, children }: AuthProviderProps) {
  const [mode, setMode] = useState<AuthMode | null>(null);

  const open = useCallback((m: AuthMode) => setMode(m), []);
  const close = useCallback(() => setMode(null), []);

  const value = useMemo<AuthDialogCtx>(() => ({ open, close }), [open, close]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <AuthModal
        mode={mode}
        onClose={close}
        onSwap={setMode}
        // If the user is already authenticated, never show the modal.
        suppressed={!!user}
      />
    </Ctx.Provider>
  );
}
