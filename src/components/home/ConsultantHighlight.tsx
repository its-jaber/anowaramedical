import Image from "next/image";
import { GraduationCap } from "lucide-react";
import Section from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { business } from "@/lib/business";

export default function ConsultantHighlight() {
  return (
    <Section>
      <Reveal className="rounded-2xl bg-primary-900 text-white overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-12">
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="h-40 w-40 sm:h-48 sm:w-48 rounded-2xl bg-primary-800 border border-white/10 overflow-hidden relative shrink-0">
              <Image
                src={business.consultant.photo}
                alt={business.consultant.name}
                fill
                sizes="(min-width: 640px) 12rem, 10rem"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <Badge className="bg-white/10 border-white/10 text-primary-100">
              <GraduationCap size={14} /> Chief Consultant, Pathology
            </Badge>
            <h2 className="mt-4 font-serif text-2xl sm:text-3xl font-semibold">
              {business.consultant.name}
            </h2>
            <p className="mt-4 text-primary-100 leading-relaxed max-w-2xl">
              {business.consultant.blurb}
            </p>
            <div className="mt-7">
              <Button href="/about#consultant" variant="accent" size="md">
                Read the full profile
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
