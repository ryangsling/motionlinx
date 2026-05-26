"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";
import type { StoreBalance } from "@/lib/store";

interface StoreContextValue {
  balance: StoreBalance | null;
  loading: boolean;
  refresh: () => Promise<void>;
  purchasedTools: string[];
}

const StoreContext = createContext<StoreContextValue>({
  balance: null,
  loading: true,
  refresh: async () => {},
  purchasedTools: [],
});

export function useStore() {
  return useContext(StoreContext);
}

export function StoreProvider({ children, initialBalance }: { children: React.ReactNode; initialBalance: StoreBalance | null }) {
  const [balance, setBalance] = useState<StoreBalance | null>(initialBalance);
  const [purchasedTools, setPurchasedTools] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const [balRes, purRes] = await Promise.all([
        fetch("/api/store/balance"),
        fetch("/api/store/purchases"),
      ]);
      if (balRes.ok) {
        const data = await balRes.json();
        setBalance(data);
      }
      if (purRes.ok) {
        const data = await purRes.json();
        setPurchasedTools(data.toolIds ?? []);
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <StoreContext.Provider value={{ balance, loading, refresh, purchasedTools }}>
      {children}
    </StoreContext.Provider>
  );
}
