"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { COPY, NAV, PROFILE } from "@/lib/data";

function FooterYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          aria-label={COPY.navigation.openMenu}
          className="p-2 rounded-full hover:bg-accent/10 transition-colors"
        >
          <Menu className="h-5 w-5" />
        </SheetTrigger>

        <SheetContent side="right" className="flex flex-col p-0 w-72">
          {/* Header */}
          <SheetHeader className="flex flex-row items-center justify-between px-4 py-3 border-b">
            <SheetTitle className="flex items-center gap-2 font-semibold text-base">
              <a
                href="#top"
                className="flex items-center gap-2 text-sm font-medium tracking-tight"
              >
                <span className="inline-block h-2 w-2 rounded-full bg-accent" />
                <span>{PROFILE.firstName} {PROFILE.lastName}</span>
              </a>
            </SheetTitle>
            <button
              onClick={() => setOpen(false)}
              aria-label={COPY.navigation.closeMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-accent/10 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </SheetHeader>

          {/* Nav */}
          <nav className="flex-1 overflow-y-auto px-3 py-4">
            <p className="px-2 mb-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {COPY.navigation.heading}
            </p>
            <ul className="space-y-1">
              {NAV.map(({ href, label }) => {
                const isActive = pathname === href;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between px-3 py-2 rounded-full text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent/10",
                      )}
                    >
                      {label}
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <a
              href="#contact"
              className="group mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-hover"
            >
              {COPY.contact.kicker}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </nav>

          {/* Footer */}
          <div className="border-t px-4 py-3 text-xs text-muted-foreground">
            {COPY.footer.copyright} <FooterYear /> {PROFILE.firstName}{" "}
            {PROFILE.lastName}.
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
