"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import StorefrontLoadingScreen from "@/components/ui/StorefrontLoadingScreen";
import { AnimatePresence } from "framer-motion";

type GlobalLoaderContextType = {
  loading: boolean;
  setLoading: (value: boolean) => void;
};

const GlobalLoaderContext = createContext<GlobalLoaderContextType | undefined>(
  undefined
);

export function GlobalLoaderProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(false); // Don't start automatically

  return (
    <GlobalLoaderContext.Provider value={{ loading, setLoading }}>
      <AnimatePresence>
        {loading && (
          <StorefrontLoadingScreen 
            onComplete={() => setLoading(false)} 
          />
        )}
      </AnimatePresence>
      {children}
    </GlobalLoaderContext.Provider>
  );
}

export function useGlobalLoader() {
  const context = useContext(GlobalLoaderContext);
  if (!context) {
    throw new Error("useGlobalLoader must be used within GlobalLoaderProvider");
  }
  return context;
}
