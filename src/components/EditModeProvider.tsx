"use client";

import { createContext, useContext, useEffect, useState } from "react";

const EditModeContext = createContext<{
  isEditMode: boolean;
  toggleEditMode: () => void;
}>({ isEditMode: false, toggleEditMode: () => {} });

export function useEditMode() {
  return useContext(EditModeContext);
}

export default function EditModeProvider({ children }: { children: React.ReactNode }) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("boswell:edit-mode");
    if (saved === "true") {
      setIsEditMode(true);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("boswell:edit-mode", String(isEditMode));
  }, [isEditMode, mounted]);

  const toggleEditMode = () => setIsEditMode((v) => !v);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <EditModeContext.Provider value={{ isEditMode, toggleEditMode }}>
      {children}
    </EditModeContext.Provider>
  );
}
