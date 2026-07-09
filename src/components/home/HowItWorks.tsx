import Section, { SectionHeading } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { howItWorks } from "@/lib/business";

export default function HowItWorks() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Getting started"
        title="How it works"
        align="center"
        className="mx-auto"
      />
      <RevealGroup className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 relative">
        {howItWorks.map((step) => (
          <RevealItem key={step.step} className="relative text-center flex flex-col items-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-serif text-lg font-semibold">
              {step.step}
            </span>
            <span className="mt-4 flex h-10 w-10 items-center justify-center rounded-md bg-primary-700 text-white">
              <Icon name={step.icon} size={18} />
            </span>
            <h3 className="mt-4 font-serif text-lg font-semibold text-ink-900">{step.title}</h3>
            <p className="mt-2 text-sm text-ink-600 leading-relaxed max-w-xs">
              {step.description}
            </p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
