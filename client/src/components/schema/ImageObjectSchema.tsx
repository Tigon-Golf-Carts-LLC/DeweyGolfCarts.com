import { useEffect } from "react";

interface ImageObjectSchemaProps {
  url: string;
  name?: string;
  description?: string;
  width?: number;
  height?: number;
  encodingFormat?: string;
  contentUrl?: string;
  thumbnailUrl?: string;
  caption?: string;
  copyrightHolder?: string;
  creditText?: string;
  creator?: string;
  datePublished?: string;
  license?: string;
  acquireLicensePage?: string;
}

export default function ImageObjectSchema({
  url,
  name,
  description,
  width,
  height,
  encodingFormat = "image/png",
  contentUrl,
  thumbnailUrl,
  caption,
  copyrightHolder = "Dewey Beach Golf Carts",
  creditText = "Photo by Dewey Beach Golf Carts",
  creator = "Dewey Beach Golf Carts",
  datePublished = new Date().toISOString().split('T')[0],
  license = "https://deweygolfcarts.com/policies/terms-conditions",
  acquireLicensePage = "https://deweygolfcarts.com/contact"
}: ImageObjectSchemaProps) {
  useEffect(() => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "ImageObject",
      "url": url.startsWith('http') ? url : `https://deweygolfcarts.com${url}`,
      ...(name && { "name": name }),
      ...(description && { "description": description }),
      ...(width && { "width": width }),
      ...(height && { "height": height }),
      "encodingFormat": encodingFormat,
      "contentUrl": contentUrl || (url.startsWith('http') ? url : `https://deweygolfcarts.com${url}`),
      ...(thumbnailUrl && { "thumbnailUrl": thumbnailUrl }),
      ...(caption && { "caption": caption }),
      "copyrightHolder": {
        "@type": "Organization",
        "name": copyrightHolder
      },
      "creditText": creditText,
      "creator": {
        "@type": "Organization",
        "name": creator
      },
      "datePublished": datePublished,
      "license": license,
      "acquireLicensePage": acquireLicensePage,
      "copyrightNotice": `© ${new Date().getFullYear()} ${copyrightHolder}. All rights reserved.`
    };
    
    const existingScript = document.querySelector('script[type="application/ld+json"][data-imageobject]');
    if (existingScript) {
      existingScript.textContent = JSON.stringify(structuredData);
    } else {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-imageobject", "true");
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
    
    return () => {
      const script = document.querySelector('script[type="application/ld+json"][data-imageobject]');
      if (script) {
        script.remove();
      }
    };
  }, [url, name, description, width, height]);

  return null;
}