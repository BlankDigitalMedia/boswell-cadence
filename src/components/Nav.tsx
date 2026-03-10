"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Menu } from "lucide-react";
import EditModeToggle from "@/components/EditModeToggle";

const sections = [
  { href: "/", label: "Overview" },
  { href: "/cadence", label: "Internet Cadence" },
  { href: "/cadence/phone", label: "Phone Leads" },
  { href: "/routing", label: "SLA & Routing" },
  { href: "/stages", label: "Lead Stages" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/tools", label: "Tools" },
  { href: "/programs", label: "Programs" },
  { href: "/training", label: "Training" },
  { href: "/reference", label: "Quick Ref" },
  { href: "/commitment", label: "Commitment" },
];

export default function Nav() {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-dark border-b border-white/10 shadow-lg">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3 hover:opacity-90">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-white tracking-tight">
              NE<span className="text-brand-red">X</span>T
            </span>
            <span className="text-[10px] text-white/50 tracking-widest uppercase">Consulting</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {sections.map((s) => (
              <NavigationMenuItem key={s.href}>
                <NavigationMenuLink
                  href={s.href}
                  className={`bg-transparent text-white/70 hover:bg-white/5 hover:text-white focus:bg-white/5 focus:text-white text-xs px-2 ${
                    pathname === s.href ? "bg-white/10 text-white font-semibold" : ""
                  }`}
                >
                  {s.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-1">
          <EditModeToggle />
          {/* Mobile nav */}
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="lg:hidden text-white hover:bg-white/10" />
              }
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="bg-brand-dark text-white border-white/10">
              <SheetHeader>
                <SheetTitle className="text-white">Navigation</SheetTitle>
              </SheetHeader>
              <Separator className="bg-white/10" />
              <div className="flex flex-col gap-1 px-4">
                {sections.map((s) => (
                  <Button
                    key={s.href}
                    variant="ghost"
                    nativeButton={false}
                    className={`justify-start text-white/70 hover:bg-white/5 hover:text-white ${
                      pathname === s.href ? "bg-white/10 text-white" : ""
                    }`}
                    render={<Link href={s.href} />}
                    onClick={() => setSheetOpen(false)}
                  >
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
