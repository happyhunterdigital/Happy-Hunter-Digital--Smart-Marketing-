import React from 'react';

export const OrganizationSchema = () => (
  <>
    <script type="application/ld+json">
      {JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": "https://www.happyhunterdigital.com/#organization",
        "name": "Happy Hunter Digital",
        "alternateName": ["Happy Hunter - Smart Marketing", "HHD"],
        "url": "https://www.happyhunterdigital.com",
        "logo": "https://res.cloudinary.com/dkyg07qvv/image/upload/v1797762891/happyhunterdigital_official_logo_xttrms.svg",
        "image": "https://res.cloudinary.com/dkyg07qvv/image/upload/f_jpg,q_auto,c_fill,w_1200,h_630/v1797762527/happyhunterdigital_Elevate_your_brand_with_Smart_Marketing_e4tmd2.png",
        "telephone": "+27601016673",
        "email": "motsumitl@happyhunterdigital.com",
        "priceRange": "R",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "574 Fred Messenger Avenue, Andeon",
          "addressLocality": "Pretoria West, Pretoria",
          "addressRegion": "Gauteng",
          "postalCode": "0183",
          "addressCountry": "ZA"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": -25.7255,
          "longitude": 28.0688
        },
        "areaServed": [
          { "@type": "City", "name": "Pretoria", "@id": "https://www.wikidata.org/wiki/Q38446" },
          { "@type": "City", "name": "Johannesburg", "@id": "https://www.wikidata.org/wiki/Q34647" },
          { "@type": "Country", "name": "South Africa" }
        ],
        "founder": {
          "@type": "Person",
          "name": "Thabo Leslie Motsumi",
          "url": "https://www.happyhunterdigital.com/about",
          "jobTitle": "Founder",
          "sameAs": [
            "https://www.linkedin.com/in/thabomotsumi",
            "https://x.com/HappyHunter35"
          ]
        },
        "description": "Web development and marketing engineering for South African small businesses. We build AI-ready websites, improve Google and AI search visibility, manage Google Business Profiles, and set up WhatsApp and chatbot sales tools. Based in Pretoria, working nationwide.",
        "foundingDate": "2024",
        "servesCuisine": null,
         "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Web Development & Marketing Engineering Services",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Web Development & Engineering" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Marketing Engineering - Smart Growth Engine" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "24/7 Chatbots" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "WhatsApp Sales" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Content Writing" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Booking Systems" } }
          ]
        },
        "sameAs": [
          "https://za.linkedin.com/in/thabomotsumi",
          "https://x.com/HappyHunter35",
          "https://www.instagram.com/happyhunterdigital/",
          "https://www.tiktok.com/@happyhunterdigital",
          "https://www.facebook.com/Happyhunterdigital/"
        ]
      })}
    </script>
    <script type="application/ld+json">
      {JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "Happy Hunter Digital",
        "url": "https://www.happyhunterdigital.com",
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://www.happyhunterdigital.com/blog?q={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        }
      })}
    </script>
  </>
);
