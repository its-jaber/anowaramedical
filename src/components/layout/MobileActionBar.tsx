"use client";

import Link from "next/link";
import { Phone, MessageCircle, CalendarPlus } from "lucide-react";
import { buildTelLink, buildWhatsAppLink } from "@/lib/business";

export default function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 flex md:hidden border-t border-ink-100 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      role="navigation"
      aria-label="Quick actions"
    >
      <a
        href={buildTelLink()}
        className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 min-h-[44px] text-ink-700 active:bg-primary-50"
      >
        <Phone size={20} className="text-primary-700" />
        <span className="text-[11px] font-medium">Call</span>
      </a>
      <a
        href={buildWhatsAppLink("Hello, I would like to know more about your services.")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 min-h-[44px] text-ink-700 border-x border-ink-100 active:bg-primary-50"
      >
        <MessageCircle size={20} className="text-primary-700" />
        <span className="text-[11px] font-medium">WhatsApp</span>
      </a>
      <Link
        href="/contact#appointment"
        className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 min-h-[44px] bg-accent-500 text-white active:bg-accent-600"
      >
        <CalendarPlus size={20} />
        <span className="text-[11px] font-medium">Book</span>
      </Link>
    </div>
  );
}
