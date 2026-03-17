"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Menu, ChevronDown } from "lucide-react";
import EditModeToggle from "@/components/EditModeToggle";

const sections = [
  { href: "/", label: "Overview" },
  { href: "/cadence", label: "Internet Lead Cadence" },
  { href: "/cadence/phone", label: "Phone Lead Handling" },
  { href: "/routing", label: "SLA & Lead Routing" },
  { href: "/stages", label: "Lead Stages & Deal Flags" },
  { href: "/newsletter", label: "Newsletter & Compliance" },
  { href: "/tools", label: "Tools & Integrations" },
  { href: "/programs", label: "Sales Programs" },
  { href: "/training", label: "Training & Channel Strategy" },
  { href: "/reference", label: "Staff Quick Reference" },
  { href: "/commitment", label: "Leadership Commitment" },
  { href: "/alignment", label: "General Manager Alignment Charter" },
  { href: "/visibility", label: "Mandates & Visibility" },
  { href: "/compliance", label: "Compliance & Escalation" },
];

export default function Nav() {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentSection = sections.find((s) => s.href === pathname);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-dark border-b border-white/10 shadow-lg">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-5 py-3">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-90 flex-shrink-0">
          <span className="font-bold text-white tracking-tight text-sm">
            NE<span className="text-brand-red">X</span>T
          </span>
          <span className="hidden sm:block text-[10px] text-white/40 tracking-widest uppercase">Consulting</span>
          <span className="hidden sm:block text-white/15 mx-1">|</span>
          <span className="hidden sm:block text-[10px] text-client-gold tracking-widest uppercase font-semibold">Sam Boswell</span>
        </Link>

        {/* Desktop: current section + Sections dropdown */}
        <div className="hidden md:flex items-center gap-4">
          {/* Current page breadcrumb */}
          {currentSection && currentSection.href !== "/" && (
            <span className="text-xs text-white/40 max-w-[200px] truncate">
              {currentSection.label}
            </span>
          )}

          {/* Sections dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setDropdownOpen((v) => !v)}
              className="flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white px-3 py-1.5 border border-white/15 hover:border-white/30 transition-colors"
            >
              Sections
              <ChevronDown className={`h-3 w-3 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-1 w-56 bg-brand-dark border border-white/15 shadow-2xl z-50">
                {sections.map((s, i) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={() => setDropdownOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2.5 text-xs hover:bg-white/5 transition-colors border-b border-white/5 last:border-b-0 ${
                      pathname === s.href
                        ? "text-white bg-white/8 font-semibold"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    <span className="text-white/20 font-mono w-4 flex-shrink-0">
                      {String(i).padStart(2, "0")}
                    </span>
                    {s.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1">
          <EditModeToggle />
          {/* Mobile nav */}
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-white/10" />
              }
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="bg-brand-dark text-white border-white/10">
              <SheetHeader>
                <SheetTitle className="text-white text-sm tracking-widest uppercase">Sections</SheetTitle>
              </SheetHeader>
              <Separator className="bg-white/10" />
              <div className="flex flex-col gap-0.5 px-4 mt-2">
                {sections.map((s, i) => (
                  <Button
                    key={s.href}
                    variant="ghost"
                    nativeButton={false}
                    className={`justify-start text-white/60 hover:bg-white/5 hover:text-white gap-3 ${
                      pathname === s.href ? "bg-white/10 text-white" : ""
                    }`}
                    render={<Link href={s.href} />}
                    onClick={() => setSheetOpen(false)}
                  >
                    <span className="text-white/20 font-mono text-xs w-5">{String(i).padStart(2, "0")}</span>
                    {s.label}
                  </Button>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
