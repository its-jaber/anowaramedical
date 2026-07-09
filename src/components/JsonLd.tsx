import { business } from "@/lib/business";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: business.name,
    description: business.tagline,
    medicalSpecialty: ["Pathology"],
    url: "https://www.anowaramedical.com",
    telephone: business.contact.phones,
    email: business.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${business.address.line1}, ${business.address.line2}`,
      addressLocality: business.address.city,
      postalCode: business.address.postCode,
      addressCountry: "BD",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.address.geo.lat,
      longitude: business.address.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "08:00",
        closes: "22:00",
      },
    ],
    founder: {
      "@type": "Person",
      name: business.consultant.name,
      jobTitle: business.consultant.title,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
