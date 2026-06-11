import logoEnerviaFull from "@/app/images/logo-enervia-full.webp";
import { siteUrl } from "@/lib/site";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "ENERVIA",
  legalName: "ENERVIA",
  url: siteUrl,
  logo: `${siteUrl}${logoEnerviaFull.src}`,
  image: `${siteUrl}${logoEnerviaFull.src}`,
  description:
    "ENERVIA accompagne les projets photovoltaïques sur bâtiments, toitures, ombrières et centrales solaires au sol.",
  email: "contact@enervia.org",
  telephone: "+33971591240",
  vatID: "SK2121760806",
  taxID: "2121760806",
  identifier: [
    {
      "@type": "PropertyValue",
      propertyID: "IČO",
      value: "54 703 051",
    },
    {
      "@type": "PropertyValue",
      propertyID: "DIČ",
      value: "2121760806",
    },
    {
      "@type": "PropertyValue",
      propertyID: "TVA intracommunautaire",
      value: "SK2121760806",
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "40a Tichá",
    postalCode: "81102",
    addressLocality: "Bratislava",
    addressCountry: "SK",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+33971591240",
      email: "contact@enervia.org",
      availableLanguage: ["fr"],
      areaServed: ["FR", "SK"],
    },
  ],
  founder: {
    "@type": "Person",
    name: "Alain Pernel-Delacroix",
  },
  areaServed: [
    {
      "@type": "Country",
      name: "France",
    },
  ],
  knowsAbout: [
    "Bâtiment agricole photovoltaïque",
    "Rénovation de toiture photovoltaïque",
    "Ombrière photovoltaïque",
    "Panneaux solaires au sol",
    "Projet photovoltaïque professionnel",
  ],
};

export default function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
