import { useEffect } from "react";

interface NavigationItem {
  name: string;
  url: string;
  description?: string;
}

interface SiteNavigationSchemaProps {
  navigationItems?: NavigationItem[];
}

export default function SiteNavigationSchema({ 
  navigationItems = [
    { name: "Home", url: "https://deweygolfcarts.com/", description: "Dewey Beach Golf Carts homepage" },
    { name: "Inventory", url: "https://deweygolfcarts.com/inventory", description: "Browse our golf cart inventory" },
    { name: "Rentals", url: "https://deweygolfcarts.com/rentals", description: "Golf cart rental services" },
    { name: "Services", url: "https://deweygolfcarts.com/services", description: "Golf cart maintenance and repair services" },
    { name: "Showroom", url: "https://deweygolfcarts.com/showroom", description: "Visit our showroom locations" },
    { name: "About", url: "https://deweygolfcarts.com/about", description: "About Dewey Beach Golf Carts" },
    { name: "Contact", url: "https://deweygolfcarts.com/contact", description: "Contact information and locations" }
  ]
}: SiteNavigationSchemaProps) {
  useEffect(() => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "SiteNavigationElement",
      "name": "Main Navigation",
      "about": {
        "@type": "WebSite",
        "name": "Dewey Beach Golf Carts",
        "url": "https://deweygolfcarts.com"
      },
      "hasPart": navigationItems.map((item, index) => ({
        "@type": "WebPageElement",
        "name": item.name,
        "description": item.description,
        "url": item.url,
        "position": index + 1
      }))
    };
    
    const existingScript = document.querySelector('script[type="application/ld+json"][data-navigation]');
    if (existingScript) {
      existingScript.textContent = JSON.stringify(structuredData);
    } else {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-navigation", "true");
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
    
    return () => {
      const script = document.querySelector('script[type="application/ld+json"][data-navigation]');
      if (script) {
        script.remove();
      }
    };
  }, [navigationItems]);

  return null;
}