"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { createContext, ReactNode, useContext } from "react";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
const convex = convexUrl ? new ConvexReactClient(convexUrl) : null;

const ConvexAvailableCtx = createContext(false);
export const useConvexAvailable = () => useContext(ConvexAvailableCtx);

export default function ConvexClientProvider({ children }: { children: ReactNode }) {
  if (!convex) {
    return (
      <ConvexAvailableCtx.Provider value={false}>
        {children}
      </ConvexAvailableCtx.Provider>
    );
  }
  return (
    <ConvexAvailableCtx.Provider value={true}>
      <ConvexProvider client={convex}>{children}</ConvexProvider>
    </ConvexAvailableCtx.Provider>
  );
}
