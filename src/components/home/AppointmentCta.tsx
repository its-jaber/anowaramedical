import { Reveal } from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function AppointmentCta() {
  return (
    <section className="bg-primary-800">
      <Container className="py-14 sm:py-16">
        <Reveal className="flex flex-col items-center text-center gap-5">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white max-w-2xl text-balance">
            Ready to book your test? Let&rsquo;s get you seen quickly.
          </h2>
          <p className="text-primary-100 max-w-xl">
            Request an appointment and our team will confirm your slot &mdash; or call us directly for same-day help.
          </p>
          <Button href="/contact#appointment" variant="accent" size="lg">
            Request an Appointment
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
