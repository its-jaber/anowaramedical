import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Share2 } from "lucide-react";
import Container from "@/components/ui/Container";
import { business, buildTelLink, flagshipServices } from "@/lib/business";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-950 text-primary-100">
      <Container className="py-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white font-serif font-semibold text-lg">
              A
            </span>
            <span className="font-serif font-semibold text-white text-lg">Anowara Medical</span>
          </div>
          <p className="text-sm text-primary-200 leading-relaxed">
            {business.tagline}
          </p>
          <div className="flex items-center gap-3 mt-5">
            {/* TODO: client to provide real Facebook / social page URL — do not link to a generic homepage. */}
            {business.social.facebook.startsWith("{{") ? (
              <span
                title="Facebook — pending client-provided link"
                aria-label="Facebook link pending client-provided URL"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white/50 cursor-not-allowed"
              >
                <Share2 size={16} />
              </span>
            ) : (
              <a
                href={business.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anowara Medical Services on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <Share2 size={16} />
              </a>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm text-primary-200">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link href="/contact#appointment" className="hover:text-white transition-colors">Book Appointment</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            Our Services
          </h3>
          <ul className="space-y-2.5 text-sm text-primary-200">
            {flagshipServices.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="hover:text-white transition-colors">
                  {service.shortName ?? service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            Visit &amp; Contact
          </h3>
          <ul className="space-y-3 text-sm text-primary-200">
            <li className="flex gap-2.5">
              <MapPin size={18} className="shrink-0 text-primary-400 mt-0.5" />
              <span>{business.address.full}</span>
            </li>
            <li className="flex gap-2.5">
              <Clock size={18} className="shrink-0 text-primary-400 mt-0.5" />
              <span>
                {business.hours.days}
                <br />
                {business.hours.time} &middot; {business.hours.closed} closed
              </span>
            </li>
            <li className="flex gap-2.5">
              <Phone size={18} className="shrink-0 text-primary-400 mt-0.5" />
              <span className="flex flex-col">
                {business.contact.phones.map((phone) => (
                  <a key={phone} href={buildTelLink(phone)} className="hover:text-white transition-colors">
                    {phone}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-2.5">
              <Mail size={18} className="shrink-0 text-primary-400 mt-0.5" />
              <a href={`mailto:${business.contact.email}`} className="hover:text-white transition-colors">
                {business.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-primary-300">
          <p>&copy; {year} {business.name}. All rights reserved.</p>
          <p>Established {business.established} &middot; Dhanmondi, Dhaka</p>
        </Container>
      </div>
    </footer>
  );
}
