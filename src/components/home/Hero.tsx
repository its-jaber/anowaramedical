"use client";

import { motion, type Variants } from "framer-motion";
import { Phone, MessageCircle, ShieldCheck, Clock3, UserRoundCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { business, buildTelLink, buildWhatsAppLink } from "@/lib/business";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-white to-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-32 h-72 w-72 rounded-full bg-accent-100/50 blur-3xl"
      />
      <Container className="relative py-16 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            className="lg:col-span-7"
            initial="hidden"
            animate="visible"
            variants={container}
          >
            <motion.span
              variants={item}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-primary-700 border border-primary-200 shadow-soft"
            >
              Est. {business.established} &middot; Specialist Cytology &amp; Pathology
            </motion.span>

            <motion.h1
              variants={item}
              className="mt-6 text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-ink-900 leading-[1.1] tracking-tight text-balance"
            >
              27+ years of trusted, specialist cytology &amp; pathology diagnostics in Dhanmondi.
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 text-lg text-ink-600 leading-relaxed max-w-xl"
            >
              Anowara Medical Services offers consultant-led FNAC, histopathology, frozen
              section and pathology diagnostics — calm, accurate, and easy to reach in the
              heart of Dhanmondi.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-col sm:flex-row gap-3">
              <Button href="/contact#appointment" variant="accent" size="lg">
                Request Appointment
              </Button>
              <Button href={buildTelLink()} variant="secondary" size="lg">
                <Phone size={18} /> Call Now
              </Button>
              <Button
                href={buildWhatsAppLink("Hello, I would like to book an appointment.")}
                variant="ghost"
                size="lg"
                external
              >
                <MessageCircle size={18} /> WhatsApp
              </Button>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-600"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-primary-600" /> Est. 1997
              </span>
              <span className="flex items-center gap-2">
                <UserRoundCheck size={17} className="text-primary-600" /> Specialist Consultant
              </span>
              <span className="flex items-center gap-2">
                <Clock3 size={17} className="text-primary-600" /> Sat&ndash;Thu, 8am&ndash;10pm
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative rounded-2xl bg-white p-2 shadow-lifted border border-ink-100">
              <div className="rounded-xl bg-gradient-to-br from-primary-700 to-primary-900 aspect-[4/5] sm:aspect-square lg:aspect-[4/5] flex flex-col justify-between p-8 text-white overflow-hidden relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-[0.08]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 60% 70%, white 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />
                <div className="relative">
                  <p className="text-xs uppercase tracking-wider text-primary-200 font-semibold">
                    Chief Consultant, Pathology
                  </p>
                  <p className="mt-2 font-serif text-xl font-semibold leading-snug">
                    {business.consultant.name}
                  </p>
                </div>
                <div className="relative grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-white/10 p-4 backdrop-blur-sm">
                    <p className="text-2xl font-serif font-semibold">27+</p>
                    <p className="text-xs text-primary-100 mt-1">Years serving Dhanmondi</p>
                  </div>
                  <div className="rounded-lg bg-white/10 p-4 backdrop-blur-sm">
                    <p className="text-2xl font-serif font-semibold">8+</p>
                    <p className="text-xs text-primary-100 mt-1">Specialist diagnostics</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
