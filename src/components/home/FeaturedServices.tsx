import Section, { SectionHeading } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import ServiceCard from "@/components/ui/ServiceCard";
import Button from "@/components/ui/Button";
import { flagshipServices } from "@/lib/business";

export default function FeaturedServices() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="What we do"
        title="Specialist diagnostics, clearly explained"
        description="Our flagship cytology and histopathology services, led directly by our Chief Consultant."
      />
      <RevealGroup className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {flagshipServices.map((service) => (
          <RevealItem key={service.slug}>
            <ServiceCard service={service} />
          </RevealItem>
        ))}
      </RevealGroup>
      <div className="mt-10 flex justify-center">
        <Button href="/services" variant="secondary" size="md">
          View all services
        </Button>
      </div>
    </Section>
  );
}
