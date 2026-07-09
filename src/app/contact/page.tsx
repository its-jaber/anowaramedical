import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle, Navigation } from "lucide-react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import AppointmentForm from "@/components/forms/AppointmentForm";
import { business, buildTelLink, buildWhatsAppLink } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact & Appointment",
  description:
    "Contact Anowara Medical Services in Dhanmondi, Dhaka. Call, WhatsApp, or request an appointment online for FNAC, histopathology, Pap cytology and more.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const mapQuery = encodeURIComponent(business.address.full);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  return (
    <>
      <section className="bg-primary-50/60 border-b border-primary-100">
        <Container className="py-16 sm:py-20 text-center max-w-3xl">
          <Badge className="mx-auto">Contact Us</Badge>
          <h1 className="mt-5 text-3xl sm:text-4xl font-semibold text-ink-900 tracking-tight">
            We&rsquo;re easy to reach, six days a week
          </h1>
          <p className="mt-5 text-lg text-ink-600 leading-relaxed">
            Call, message us on WhatsApp, or request an appointment below and our team will
            confirm your slot.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <Reveal className="rounded-xl border border-ink-100 bg-white p-7 shadow-card">
              <h2 className="font-serif text-xl font-semibold text-ink-900">Contact details</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex gap-3">
                  <MapPin size={18} className="shrink-0 text-primary-600 mt-0.5" />
                  <span className="text-ink-600">{business.address.full}</span>
                </li>
                <li className="flex gap-3">
                  <Clock size={18} className="shrink-0 text-primary-600 mt-0.5" />
                  <span className="text-ink-600">
                    {business.hours.days}
                    <br />
                    {business.hours.time} &middot; {business.hours.closed} closed
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone size={18} className="shrink-0 text-primary-600 mt-0.5" />
                  <span className="flex flex-col text-ink-600">
                    {business.contact.phones.map((phone) => (
                      <a key={phone} href={buildTelLink(phone)} className="hover:text-primary-700">
                        {phone}
                      </a>
                    ))}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Mail size={18} className="shrink-0 text-primary-600 mt-0.5" />
                  <a
                    href={`mailto:${business.contact.email}`}
                    className="text-ink-600 hover:text-primary-700"
                  >
                    {business.contact.email}
                  </a>
                </li>
              </ul>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button href={buildTelLink()} variant="primary" size="md">
                  <Phone size={16} /> Call
                </Button>
                <Button
                  href={buildWhatsAppLink("Hello, I would like to know more about your services.")}
                  variant="secondary"
                  size="md"
                  external
                >
                  <MessageCircle size={16} /> WhatsApp
                </Button>
              </div>
              <Button href={directionsUrl} variant="ghost" size="md" external className="mt-3 w-full">
                <Navigation size={16} /> Get Directions
              </Button>
            </Reveal>

            <Reveal delay={0.1} className="rounded-xl overflow-hidden border border-ink-100 shadow-card min-h-[280px]">
              <iframe
                title={`Map showing ${business.name} location`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="w-full h-full min-h-[280px]"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>

          <Reveal
            delay={0.05}
            id="appointment"
            as="div"
            className="lg:col-span-3 rounded-xl border border-ink-100 bg-white p-7 sm:p-9 shadow-card scroll-mt-24"
          >
            <h2 className="font-serif text-2xl font-semibold text-ink-900">
              Request an appointment
            </h2>
            <p className="mt-2 text-ink-600">
              Fill in the form and our team will call you to confirm the details. Your
              information stays with us and is only used to arrange your visit.
            </p>
            <div className="mt-7">
              <AppointmentForm />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
