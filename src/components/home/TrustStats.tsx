import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { business } from "@/lib/business";

export default function TrustStats() {
  return (
    <section className="border-y border-ink-100 bg-white">
      <Container className="py-10 sm:py-12">
        <RevealGroup className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {business.stats.map((stat) => (
            <RevealItem key={stat.label} className="text-center">
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-primary-800">
                {stat.display ?? <AnimatedCounter value={stat.value} suffix={stat.suffix} />}
              </p>
              <p className="mt-1.5 text-sm text-ink-600">{stat.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
