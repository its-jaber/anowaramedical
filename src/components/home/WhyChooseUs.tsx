import Section, { SectionHeading } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { valueProps } from "@/lib/business";

export default function WhyChooseUs() {
  return (
    <Section className="bg-primary-50/50">
      <SectionHeading
        eyebrow="Why choose Anowara"
        title="Built on specialist care, not shortcuts"
        align="center"
        className="mx-auto"
      />
      <RevealGroup className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {valueProps.map((value) => (
          <RevealItem
            key={value.title}
            className="rounded-xl bg-white border border-ink-100 p-6 shadow-card"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary-700 text-white">
              <Icon name={value.icon} size={22} />
            </span>
            <h3 className="mt-4 font-serif text-lg font-semibold text-ink-900">{value.title}</h3>
            <p className="mt-2 text-sm text-ink-600 leading-relaxed">{value.description}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
