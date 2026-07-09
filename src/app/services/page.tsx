import type { Metadata } from "next";
import Section, { SectionHeading } from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import ServiceCard from "@/components/ui/ServiceCard";
import Badge from "@/components/ui/Badge";
import { services, serviceCategories } from "@/lib/business";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "CT- and USG-guided FNAC, general FNAC, Pap cytology, exfoliative cytology, histopathology, frozen section and general diagnostic lab services at Anowara Medical Services, Dhanmondi.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-primary-50/60 border-b border-primary-100">
        <Container className="py-16 sm:py-20 text-center max-w-3xl">
          <Badge className="mx-auto">Our Services</Badge>
          <h1 className="mt-5 text-3xl sm:text-4xl font-semibold text-ink-900 tracking-tight">
            Specialist cytology, histopathology &amp; diagnostics
          </h1>
          <p className="mt-5 text-lg text-ink-600 leading-relaxed">
            Every test at Anowara Medical Services is processed under the direct oversight of
            our Chief Consultant, Prof. Dr. Mohammad Golam Mostafa.
          </p>
        </Container>
      </section>

      {serviceCategories.map((category) => {
        const items = services.filter((s) => s.category === category);
        if (items.length === 0) return null;
        return (
          <Section key={category}>
            <SectionHeading title={category} eyebrow="Service group" />
            <RevealGroup className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((service) => (
                <RevealItem key={service.slug}>
                  <ServiceCard service={service} />
                </RevealItem>
              ))}
            </RevealGroup>
          </Section>
        );
      })}
    </>
  );
}
