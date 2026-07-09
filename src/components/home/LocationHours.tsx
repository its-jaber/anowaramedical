import { Phone, MessageCircle, Navigation } from "lucide-react";
import Section, { SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { business, buildTelLink, buildWhatsAppLink } from "@/lib/business";

export default function LocationHours() {
  const mapQuery = encodeURIComponent(business.address.full);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  return (
    <Section className="bg-primary-50/50">
      <SectionHeading
        eyebrow="Visit us"
        title="Find us in Dhanmondi"
        description={business.address.full}
      />
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <Reveal className="rounded-xl overflow-hidden border border-ink-100 shadow-card min-h-[320px]">
          <iframe
            title={`Map showing ${business.name} location`}
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            className="w-full h-full min-h-[320px]"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>

        <Reveal delay={0.1} className="rounded-xl bg-white border border-ink-100 shadow-card p-7 sm:p-8 flex flex-col">
          <h3 className="font-serif text-xl font-semibold text-ink-900">Opening Hours</h3>
          <dl className="mt-5 divide-y divide-ink-100 text-sm">
            {business.hours.schedule.map((row) => (
              <div key={row.day} className="flex items-center justify-between py-2.5">
                <dt className="text-ink-600">{row.day}</dt>
                <dd
                  className={
                    row.hours === "Closed"
                      ? "font-medium text-ink-400"
                      : "font-medium text-ink-900"
                  }
                >
                  {row.hours}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Button href={buildTelLink()} variant="primary" size="md">
              <Phone size={16} /> Call
            </Button>
            <Button
              href={buildWhatsAppLink("Hello, I would like to visit Anowara Medical Services.")}
              variant="secondary"
              size="md"
              external
            >
              <MessageCircle size={16} /> WhatsApp
            </Button>
            <Button href={directionsUrl} variant="secondary" size="md" external>
              <Navigation size={16} /> Directions
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
