"use client";

import { useEditMode } from "@/components/EditModeProvider";
import { Button } from "@/components/ui/button";
import { Pencil, Eye } from "lucide-react";

export default function EditModeToggle() {
  const { isEditMode, toggleEditMode } = useEditMode();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleEditMode}
      className={`h-8 w-8 ${
        isEditMode
          ? "bg-brand-red/20 text-brand-red hover:bg-brand-red/30"
          : "text-white hover:bg-white/10"
      }`}
      aria-label={isEditMode ? "Switch to presentation mode" : "Switch to edit mode"}
      title={isEditMode ? "Editing — click to view" : "Viewing — click to edit"}
    >
      {isEditMode ? (
        <Pencil className="h-4 w-4" />
      ) : (
        <Eye className="h-4 w-4" />
      )}
    </Button>
  );
}
