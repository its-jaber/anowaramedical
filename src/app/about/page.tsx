import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, Target, History } from "lucide-react";
import Section, { SectionHeading } from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Anowara Medical Services — established 1997, a specialist cytology and pathology diagnostic center in Dhanmondi, Dhaka led by Prof. Dr. Mohammad Golam Mostafa.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-primary-50/60 border-b border-primary-100">
        <Container className="py-16 sm:py-20 text-center max-w-3xl">
          <Badge className="mx-auto">About Anowara Medical Services</Badge>
          <h1 className="mt-5 text-3xl sm:text-4xl font-semibold text-ink-900 tracking-tight">
            Specialist diagnostics, built on 27+ years of trust
          </h1>
          <p className="mt-5 text-lg text-ink-600 leading-relaxed">
            Since {business.established}, Anowara Medical Services has served patients and
            referring doctors across Dhaka with consultant-led cytology, histopathology and
            general diagnostic services from our center in Dhanmondi.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <Reveal className="rounded-xl border border-ink-100 bg-white p-8 shadow-card">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary-100 text-primary-700">
              <History size={22} />
            </span>
            <h2 className="mt-5 font-serif text-2xl font-semibold text-ink-900">Our story</h2>
            <p className="mt-4 text-ink-600 leading-relaxed">
              Anowara Medical Services was established in {business.established} in Dhanmondi,
              Dhaka, with a clear purpose: to bring specialist-grade cytology and pathology
              diagnostics — the kind usually reserved for large tertiary hospitals — into an
              accessible, neighbourhood setting. Over 27 years, we have grown into a trusted
              referral point for physicians and a reassuring, familiar name for patients across
              the city.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="rounded-xl border border-ink-100 bg-white p-8 shadow-card">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary-100 text-primary-700">
              <Target size={22} />
            </span>
            <h2 className="mt-5 font-serif text-2xl font-semibold text-ink-900">Our mission</h2>
            <p className="mt-4 text-ink-600 leading-relaxed">
              To provide accurate, timely and compassionate diagnostic services — led directly
              by a specialist consultant pathologist — so that patients and their doctors can
              make confident decisions about the next step in care, without unnecessary delay
              or anxiety.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section id="consultant" className="bg-primary-900 text-white scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="h-48 w-48 sm:h-56 sm:w-56 rounded-2xl bg-primary-800 border border-white/10 overflow-hidden relative shrink-0">
              <Image
                src={business.consultant.photo}
                alt={business.consultant.name}
                fill
                sizes="(min-width: 640px) 14rem, 12rem"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <Badge className="bg-white/10 border-white/10 text-primary-100">
              <GraduationCap size={14} /> Chief Consultant, Pathology
            </Badge>
            <h2 className="mt-4 font-serif text-2xl sm:text-3xl font-semibold">
              {business.consultant.name}
            </h2>
            <p className="mt-4 text-primary-100 leading-relaxed max-w-2xl">
              {business.consultant.blurb} As Chief Consultant, Prof. Dr. Mostafa personally
              oversees cytology and histopathology reporting at Anowara Medical Services,
              ensuring every FNAC, Pap smear, biopsy and frozen section case receives specialist
              attention.
            </p>
            <p className="mt-4 text-primary-100 leading-relaxed max-w-2xl">
              {/* TODO: client to supply full academic credentials, affiliations and career history for a fuller profile. */}
              {"{{TODO: additional academic qualifications, affiliations and career highlights to be supplied by client}}"}
            </p>
            <div className="mt-7">
              <Button href="/contact#appointment" variant="accent" size="md">
                Book a consultation
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Leadership"
          title="Directors"
          description="Meet the leadership guiding Anowara Medical Services."
        />
        {/* TODO: client to provide real director names, titles and photographs. Do not invent or reuse placeholder names. */}
        <RevealGroup className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {business.directors.map((director) => (
            <RevealItem
              key={director.title}
              className="rounded-xl border border-dashed border-ink-300 bg-ink-50 p-6 flex items-center gap-4"
            >
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink-200 text-ink-500 text-xs font-medium text-center">
                Photo
                <br />
                pending
              </span>
              <div>
                <p className="font-serif text-lg font-semibold text-ink-500">{director.name}</p>
                <p className="text-sm text-ink-400">{director.title}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </>
  );
}
