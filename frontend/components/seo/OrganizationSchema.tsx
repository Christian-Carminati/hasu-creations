export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Hasu Creations",
    "description": "Handmade • Sustainable • Unique",
    "url": "https://hasu-creations.vercel.app",
    "logo": "https://hasu-creations.vercel.app/logo.png",
    "sameAs": [
      // Add social media URLs here when available
      // "https://www.facebook.com/hasucreations",
      // "https://www.instagram.com/hasucreations", 
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Service",
      "email": "info@hasucreations.com"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
