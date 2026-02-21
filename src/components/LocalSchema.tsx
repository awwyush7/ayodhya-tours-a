export default function LocalSchema() {
    const schema = {
      "@context": "https://schema.org",
      "@type": "TouristInformationCenter",
      "name": "Ayodhya Heritage Tours",
      "description": "Local expert tour guide services in Ayodhya.",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Ayodhya",
        "addressRegion": "UP",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "26.7922",
        "longitude": "82.1998"
      },
      "url": "https://your-domain.vercel.app"
    };
  
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    );
  }