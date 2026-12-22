import React from 'react';

// The canonical business entity (LocalBusiness / ProfessionalService) lives in
// index.html so crawlers that never run JavaScript still see it. This component
// only adds the WebSite entity, keyed to the same organisation and site URL.
export const OrganizationSchema = () => (
  <script type="application/ld+json">
    {JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://www.happyhunterdigital.com/#website",
      "name": "Happy Hunter Digital",
      "url": "https://www.happyhunterdigital.com",
      "publisher": { "@id": "https://www.happyhunterdigital.com/#organization" },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://www.happyhunterdigital.com/smart-news?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    })}
  </script>
);
