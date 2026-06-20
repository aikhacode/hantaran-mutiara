export default function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Hantaran Mutiara",
    "image": "https://picsum.photos/seed/hantaran/800/600",
    "@id": "https://hantaranmutiara.com",
    "url": "https://hantaranmutiara.com",
    "telephone": "+6282233125794",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Kav Telkom Blok A 16, Karangnongko, Pekarungan",
      "addressLocality": "Sukodono, Sidoarjo",
      "postalCode": "61258",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -7.4000,
      "longitude": 112.6800
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "48"
    },
    "priceRange": "$$"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
