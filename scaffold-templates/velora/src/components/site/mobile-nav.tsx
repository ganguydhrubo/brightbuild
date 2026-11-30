import { useState } from "react";
import { MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NavLink } from "./nav-link";
import { navLinks, site } from "./site-config";

/** Slide-over nav for small screens; the desktop nav is `hidden md:flex`. */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Open menu"
        >
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-72">
        <SheetTitle className="px-6 pt-6">{site.name}</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <nav className="flex flex-col gap-1 px-3 pb-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2.5 text-base text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 rounded-full bg-primary px-4 py-2.5 text-center text-sm font-medium text-primary-foreground"
          >
            Book a demo
          </NavLink>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
