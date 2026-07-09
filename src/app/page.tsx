import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import TrustStats from "@/components/home/TrustStats";
import FeaturedServices from "@/components/home/FeaturedServices";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ConsultantHighlight from "@/components/home/ConsultantHighlight";
import HowItWorks from "@/components/home/HowItWorks";
import LocationHours from "@/components/home/LocationHours";
import AppointmentCta from "@/components/home/AppointmentCta";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Diagnostic & Pathology Center in Dhanmondi, Dhaka",
  description: `${business.tagline} CT- and USG-guided FNAC, histopathology, frozen section, Pap cytology and more, led by Prof. Dr. Mohammad Golam Mostafa.`,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStats />
      <FeaturedServices />
      <WhyChooseUs />
      <ConsultantHighlight />
      <HowItWorks />
      <LocationHours />
      <AppointmentCta />
    </>
  );
}
