"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Phone, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import { business, buildTelLink, buildWhatsAppLink } from "@/lib/business";
import { cn } from "@/lib/utils";

interface NavLink {
  href: string;
  label: string;
}

export default function MobileDrawer({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
}) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink-950/40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-y-0 right-0 z-50 w-full max-w-xs bg-white shadow-lifted md:hidden flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
          >
            <div className="flex items-center justify-between px-5 h-20 border-b border-ink-100">
              <span className="font-serif font-semibold text-ink-900">Menu</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="rounded-md p-2 text-ink-600 hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-700"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="flex flex-col gap-1 px-3 py-4" aria-label="Primary">
              {links.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      "rounded-md px-3 py-3 text-base font-medium transition-colors",
                      active ? "bg-primary-50 text-primary-700" : "text-ink-700 hover:bg-primary-50"
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto px-5 py-6 border-t border-ink-100 flex flex-col gap-3">
              <Button href="/contact#appointment" variant="accent" size="lg" className="w-full" onClick={onClose}>
                Book Appointment
              </Button>
              <a
                href={buildTelLink()}
                onClick={onClose}
                className="flex items-center justify-center gap-2 rounded-md border border-primary-200 px-5 py-3 text-sm font-medium text-primary-800 hover:bg-primary-50"
              >
                <Phone size={16} /> Call {business.contact.primaryPhone}
              </a>
              <a
                href={buildWhatsAppLink("Hello, I would like to know more about your services.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex items-center justify-center gap-2 rounded-md border border-primary-200 px-5 py-3 text-sm font-medium text-primary-800 hover:bg-primary-50"
              >
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
