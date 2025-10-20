import { useEffect } from "react";
import { generatePageSEO, PageSEOConfig, extractH1TextFromDOM } from "@/utils/seo";

interface SEOHeadProps {
  // Existing props for backward compatibility
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  townName?: string;
  ogImage?: string;
  ogType?: string;
  
  // New props for dynamic SEO
  autoGenerate?: boolean;
  pageConfig?: PageSEOConfig;
  h1Text?: string;
  pageName?: string;
  pageType?: 'home' | 'location' | 'vehicle' | 'service' | 'policy' | 'about' | 'contact' | 'inventory' | 'financing';
}

export default function SEOHead({ 
  // Legacy props
  title: legacyTitle, 
  description: legacyDescription, 
  keywords: legacyKeywords, 
  canonicalUrl,
  townName,
  ogImage: legacyOgImage,
  ogType = "website",
  
  // New props
  autoGenerate = false,
  pageConfig,
  h1Text,
  pageName,
  pageType
}: SEOHeadProps) {
  
  // Generate dynamic SEO if autoGenerate is true
  let finalSEO;
  
  if (autoGenerate || pageConfig) {
    const config: PageSEOConfig = pageConfig || {
      h1Text: h1Text || extractH1TextFromDOM() || undefined,
      pageName,
      pageType,
      townName,
      heroImage: legacyOgImage
    };
    
    finalSEO = generatePageSEO(config);
  }
  
  // Use generated SEO or fallback to legacy props
  const title = finalSEO?.title || legacyTitle || "Delaware Golf Carts - Premier Electric Golf Cart Dealership";
  const description = finalSEO?.description || legacyDescription || "Discover premium electric golf carts from Delaware's premier dealership with expert sales, service, and rentals statewide. Call 1-844-844-6638.";
  const keywords = finalSEO?.keywords || legacyKeywords || "golf carts Delaware, electric golf carts, DENAGO golf carts, EVOLUTION golf carts, golf cart sales, golf cart service, golf cart rentals";
  const ogImage = finalSEO?.ogImage || legacyOgImage || "/attached_assets/DEWEY GOLF CARTS_1759158944726.png";
  const ogImageWidth = finalSEO?.ogImageWidth || 1200;
  const ogImageHeight = finalSEO?.ogImageHeight || 630;
  useEffect(() => {
    // Set page title
    document.title = title;

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", description);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = description;
      document.head.appendChild(meta);
    }

    // Update meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute("content", keywords);
    } else {
      const meta = document.createElement("meta");
      meta.name = "keywords";
      meta.content = keywords;
      document.head.appendChild(meta);
    }

    // Set canonical URL
    if (canonicalUrl) {
      const canonicalLink = document.querySelector('link[rel="canonical"]');
      if (canonicalLink) {
        canonicalLink.setAttribute("href", canonicalUrl);
      } else {
        const link = document.createElement("link");
        link.rel = "canonical";
        link.href = canonicalUrl;
        document.head.appendChild(link);
      }
    }

    // Set favicon
    const existingFavicon = document.querySelector('link[rel="icon"]');
    if (existingFavicon) {
      existingFavicon.setAttribute("href", "/attached_assets/DEWEY GOLF CARTS_1759158944726.png");
    } else {
      const favicon = document.createElement("link");
      favicon.rel = "icon";
      favicon.type = "image/png";
      favicon.href = "/attached_assets/DEWEY GOLF CARTS_1759158944726.png";
      document.head.appendChild(favicon);
    }

    // Set apple touch icon
    const existingAppleIcon = document.querySelector('link[rel="apple-touch-icon"]');
    if (existingAppleIcon) {
      existingAppleIcon.setAttribute("href", "/attached_assets/DEWEY GOLF CARTS_1759158944726.png");
    } else {
      const appleIcon = document.createElement("link");
      appleIcon.rel = "apple-touch-icon";
      appleIcon.href = "/attached_assets/DEWEY GOLF CARTS_1759158944726.png";
      document.head.appendChild(appleIcon);
    }

    // Open Graph tags
    const updateOGTag = (property: string, content: string) => {
      const existingTag = document.querySelector(`meta[property="${property}"]`);
      if (existingTag) {
        existingTag.setAttribute("content", content);
      } else {
        const meta = document.createElement("meta");
        meta.setAttribute("property", property);
        meta.content = content;
        document.head.appendChild(meta);
      }
    };

    updateOGTag("og:title", title);
    updateOGTag("og:description", description);
    updateOGTag("og:type", ogType);
    updateOGTag("og:image", ogImage.startsWith('http') ? ogImage : `https://deweygolfcarts.com${ogImage}`);
    updateOGTag("og:image:width", ogImageWidth.toString());
    updateOGTag("og:image:height", ogImageHeight.toString());
    updateOGTag("og:site_name", "Dewey Beach Golf Carts");
    updateOGTag("og:locale", "en_US");
    if (canonicalUrl) {
      updateOGTag("og:url", canonicalUrl);
    }

    // Twitter Card tags
    const updateTwitterTag = (name: string, content: string) => {
      const existingTag = document.querySelector(`meta[name="${name}"]`);
      if (existingTag) {
        existingTag.setAttribute("content", content);
      } else {
        const meta = document.createElement("meta");
        meta.name = name;
        meta.content = content;
        document.head.appendChild(meta);
      }
    };

    updateTwitterTag("twitter:card", "summary_large_image");
    updateTwitterTag("twitter:title", title);
    updateTwitterTag("twitter:description", description);
    updateTwitterTag("twitter:image", ogImage.startsWith('http') ? ogImage : `https://deweygolfcarts.com${ogImage}`);
    updateTwitterTag("twitter:site", "@deweygolfcarts");
    updateTwitterTag("twitter:creator", "@deweygolfcarts");

    // Structured Data (JSON-LD)
    if (townName) {
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": `Dewey Beach Golf Carts - ${townName}`,
        "description": description,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": townName,
          "addressRegion": "DE",
          "addressCountry": "US"
        },
        "telephone": "1-844-844-6638",
        "email": "info@deweygolfcarts.com",
        "url": canonicalUrl,
        "logo": "https://deweygolfcarts.com/attached_assets/DEWEY GOLF CARTS_1759158944726.png",
        "image": `https://deweygolfcarts.com${ogImage}`,
        "serviceArea": {
          "@type": "GeoCircle",
          "geoMidpoint": {
            "@type": "GeoCoordinates",
            "latitude": "39.1612",
            "longitude": "-75.5264"
          },
          "geoRadius": "50000"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Golf Cart Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Electric Golf Carts",
                "brand": ["Denago", "Evolution"]
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Golf Cart Sales"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Golf Cart Maintenance"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Golf Cart Rentals"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Golf Cart Financing"
              }
            }
          ]
        },
        "openingHours": "Mo-Sa 09:00-18:00",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "127"
        },
        "priceRange": "$$",
        "sameAs": [
          "https://www.facebook.com/delawaregolfcarts/",
          "https://www.pinterest.com/delawaregolfcarts/"
        ]
      };

      const existingScript = document.querySelector('script[type="application/ld+json"]');
      if (existingScript) {
        existingScript.textContent = JSON.stringify(structuredData);
      } else {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.textContent = JSON.stringify(structuredData);
        document.head.appendChild(script);
      }
    }
  }, [title, description, keywords, canonicalUrl, townName, ogImage, ogType, autoGenerate, pageConfig, h1Text, pageName, pageType]);

  return null;
}