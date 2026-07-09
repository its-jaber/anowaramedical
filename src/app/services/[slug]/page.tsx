import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, ClipboardList, ArrowLeft } from "lucide-react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { services, getServiceBySlug } from "@/lib/business";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <section className="bg-primary-50/60 border-b border-primary-100">
        <Container className="py-14 sm:py-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-700 hover:text-primary-800"
          >
            <ArrowLeft size={15} /> All services
          </Link>
          <div className="mt-6 flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-primary-700 text-white">
              <Icon name={service.icon} size={28} />
            </span>
            <div>
              <Badge>{service.category}</Badge>
              <h1 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink-900 tracking-tight">
                {service.name}
              </h1>
              <p className="mt-3 text-lg text-ink-600 leading-relaxed max-w-2xl">
                {service.summary}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <Reveal>
              <h2 className="font-serif text-2xl font-semibold text-ink-900">What it is</h2>
              <p className="mt-4 text-ink-600 leading-relaxed">{service.whatItIs}</p>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="font-serif text-2xl font-semibold text-ink-900">What to expect</h2>
              <ul className="mt-4 space-y-3">
                {service.whatToExpect.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-ink-600 leading-relaxed">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="font-serif text-2xl font-semibold text-ink-900">Preparation notes</h2>
              <ul className="mt-4 space-y-3">
                {service.prepNotes.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-ink-600 leading-relaxed">
                    <ClipboardList size={18} className="mt-0.5 shrink-0 text-primary-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink-400">
                General guidance only — always follow the specific instructions given by our
                team or your referring doctor.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:col-span-1">
            <div className="rounded-xl border border-ink-100 bg-white p-7 shadow-card sticky top-24">
              <div className="flex items-center gap-2 text-sm text-ink-500">
                <Clock size={16} className="text-primary-600" />
                Turnaround
              </div>
              <p className="mt-2 text-ink-700 leading-relaxed text-sm">{service.turnaround}</p>
              <div className="mt-6 border-t border-ink-100 pt-6">
                <p className="font-serif text-lg font-semibold text-ink-900">
                  Ready to book this test?
                </p>
                <p className="mt-2 text-sm text-ink-600">
                  Our team will confirm your appointment and answer any questions.
                </p>
                <Button href="/contact#appointment" variant="accent" size="md" className="mt-5 w-full">
                  Request Appointment
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
