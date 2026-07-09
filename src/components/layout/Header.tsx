"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import MobileDrawer from "./MobileDrawer";
import { business, buildTelLink } from "@/lib/business";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md transition-shadow duration-300",
          scrolled ? "shadow-soft" : "shadow-none border-b border-transparent"
        )}
      >
        <Container>
          <div
            className={cn(
              "flex items-center justify-between transition-all duration-300",
              scrolled ? "h-16" : "h-20"
            )}
          >
            <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label={`${business.name} — Home`}>
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary-700 text-white font-serif font-semibold text-lg">
                A
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-serif font-semibold text-ink-900 text-base sm:text-lg">
                  Anowara Medical
                </span>
                <span className="text-[11px] text-ink-500 hidden sm:block">
                  Diagnostic &amp; Pathology Center
                </span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-primary-700",
                      active ? "text-primary-700" : "text-ink-700"
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <a
                href={buildTelLink()}
                className="flex items-center gap-1.5 text-sm font-medium text-ink-700 hover:text-primary-700 transition-colors"
              >
                <Phone size={16} className="text-primary-600" />
                {business.contact.primaryPhone}
              </a>
              <Button href="/contact#appointment" variant="accent" size="md">
                Book Appointment
              </Button>
            </div>

            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-ink-700 hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-700"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </Container>
      </header>
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} links={navLinks} />
    </>
  );
}
