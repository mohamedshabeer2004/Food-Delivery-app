
import { Helmet } from 'react-helmet-async';

const Seo = ({ title, description, url }) => {
  const siteTitle = title ? `${title} | ToleNStone Food Delivery` : 'ToleNStone | Premium Food Delivery';
  const metaDescription = description || 'Experience the finest, most premium food delivery service directly to your door. Order high-quality meals now.';
  
  // JSON-LD structured data for a food establishment/delivery
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "name": "ToleNStone Food Delivery",
    "image": "https://example.com/logo.png",
    "description": metaDescription,
    "servesCuisine": ["Various", "Premium"],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Premium Lane",
      "addressLocality": "Gourmet City",
      "addressRegion": "GC",
      "postalCode": "12345",
      "addressCountry": "US"
    },
    "telephone": "+1-800-PREMIUM",
    "acceptsReservations": "False",
    "priceRange": "$$$"
  };

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{siteTitle}</title>
      <meta name="title" content={siteTitle} />
      <meta name="description" content={metaDescription} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url || 'https://example.com/'} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={metaDescription} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url || 'https://example.com/'} />
      <meta property="twitter:title" content={siteTitle} />
      <meta property="twitter:description" content={metaDescription} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default Seo;
