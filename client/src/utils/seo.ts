import { getPageBackground } from "@/utils/backgroundImages";

// Types for SEO configuration
export interface PageSEOConfig {
  title?: string;
  h1Text?: string;
  pageName?: string;
  fileName?: string;
  heroImage?: string;
  customDescription?: string;
  townName?: string;
  pageType?: 'home' | 'location' | 'vehicle' | 'service' | 'policy' | 'about' | 'contact' | 'inventory' | 'financing';
}

export interface GeneratedSEO {
  title: string;
  description: string;
  ogImage: string;
  ogImageWidth: number;
  ogImageHeight: number;
  keywords: string;
}

// Default Open Graph image fallback
const DEFAULT_OG_IMAGE = "/attached_assets/DEWEY GOLF CARTS_1759158944726.png";
const SITE_PHONE = "1-844-844-6638";
const DEFAULT_OG_WIDTH = 1200;
const DEFAULT_OG_HEIGHT = 630;

// Extract title from various sources
export function extractPageTitle(config: PageSEOConfig): string {
  // Priority: h1Text > title > inferred from pageName > inferred from fileName
  if (config.h1Text) {
    return config.h1Text;
  }
  
  if (config.title) {
    return config.title;
  }
  
  if (config.pageName) {
    return convertToTitleCase(config.pageName);
  }
  
  if (config.fileName) {
    return convertFileNameToTitle(config.fileName);
  }
  
  return "Dewey Beach Golf Carts - Premier Electric Golf Cart Dealership";
}

// Convert string to Title Case
function convertToTitleCase(str: string): string {
  return str
    .replace(/([A-Z])/g, ' $1') // Add space before capitals
    .replace(/^./, (char) => char.toUpperCase()) // Capitalize first letter
    .replace(/\s+/g, ' ') // Clean up multiple spaces
    .trim();
}

// Convert file name to title
function convertFileNameToTitle(fileName: string): string {
  return fileName
    .replace(/Page\.tsx$|\.tsx$/, '') // Remove Page.tsx or .tsx extension
    .replace(/([A-Z])/g, ' $1') // Add space before capitals
    .replace(/^./, (char) => char.toUpperCase()) // Capitalize first letter
    .replace(/\s+/g, ' ') // Clean up multiple spaces
    .trim();
}

// Generate benefit-focused meta description
export function generateMetaDescription(config: PageSEOConfig): string {
  if (config.customDescription) {
    return ensureDescriptionEndsWithPhone(config.customDescription);
  }

  const title = extractPageTitle(config);
  const pageType = config.pageType || 'home';
  const townName = config.townName;

  let benefitPhrase = "";

  switch (pageType) {
    case 'home':
      benefitPhrase = "Discover premium electric golf carts from Sussex County's premier dealership with expert sales, service, and rentals throughout Delaware";
      break;
    case 'location':
      benefitPhrase = townName 
        ? `Get professional golf cart sales, rentals, and service in ${townName}, Sussex County, Delaware with free local delivery and expert support`
        : "Get professional golf cart sales, rentals, and service throughout Sussex County, Delaware with free local delivery";
      break;
    case 'vehicle':
      benefitPhrase = "Explore premium electric golf carts with competitive financing, comprehensive warranties, and professional service";
      break;
    case 'inventory':
      benefitPhrase = "Browse our complete selection of DENAGO and EVOLUTION electric golf carts with financing options and expert guidance";
      break;
    case 'financing':
      benefitPhrase = "Secure affordable golf cart financing with flexible payment options, competitive rates, and quick approval processes";
      break;
    case 'service':
      benefitPhrase = "Get professional golf cart maintenance, repairs, and upgrades from certified technicians with genuine parts";
      break;
    case 'about':
      benefitPhrase = "Learn about Sussex County's trusted golf cart specialists providing premium electric vehicles and exceptional customer service";
      break;
    case 'contact':
      benefitPhrase = "Connect with Sussex County's golf cart experts for personalized service, expert advice, and immediate assistance";
      break;
    case 'policy':
      benefitPhrase = "Review our comprehensive policies ensuring transparent, professional service for all golf cart purchases and rentals";
      break;
    default:
      benefitPhrase = "Experience Sussex County's premier golf cart dealership with professional sales, service, and rental solutions";
  }

  return `${benefitPhrase}. Call ${SITE_PHONE}.`;
}

// Ensure description ends with phone number
function ensureDescriptionEndsWithPhone(description: string): string {
  const phonePattern = new RegExp(`${SITE_PHONE.replace(/[-.]/g, '[-.\\s]?')}`, 'i');
  
  if (phonePattern.test(description)) {
    return description;
  }
  
  // Remove any trailing period and add phone
  const cleanDesc = description.replace(/\.$/, '');
  return `${cleanDesc}. Call ${SITE_PHONE}.`;
}

// Get Open Graph image URL
export function getOGImageURL(config: PageSEOConfig): { url: string; width: number; height: number } {
  // Check for custom hero image first
  if (config.heroImage) {
    return {
      url: config.heroImage,
      width: DEFAULT_OG_WIDTH,
      height: DEFAULT_OG_HEIGHT
    };
  }

  // Try to get hero background image for the page
  if (config.pageName) {
    try {
      const backgroundImage = getPageBackground(config.pageName);
      if (backgroundImage && backgroundImage !== "/public/og/logo.png") {
        return {
          url: backgroundImage,
          width: DEFAULT_OG_WIDTH,
          height: DEFAULT_OG_HEIGHT
        };
      }
    } catch (error) {
      console.warn('Error getting background image:', error);
    }
  }

  // Fallback to default logo
  return {
    url: DEFAULT_OG_IMAGE,
    width: 512,
    height: 512
  };
}

// Generate appropriate keywords
export function generateKeywords(config: PageSEOConfig): string {
  const baseKeywords = "golf carts Sussex County Delaware, electric golf carts, DENAGO golf carts, EVOLUTION golf carts, golf cart sales, golf cart service, golf cart rentals";
  const pageType = config.pageType || 'home';
  const townName = config.townName;

  let specificKeywords = "";

  switch (pageType) {
    case 'location':
      if (townName) {
        specificKeywords = `${townName} golf carts, ${townName} golf cart sales, ${townName} golf cart rentals, ${townName} Sussex County Delaware`;
      }
      break;
    case 'vehicle':
      specificKeywords = "golf cart models, electric vehicle specifications, golf cart features, golf cart prices";
      break;
    case 'financing':
      specificKeywords = "golf cart financing, golf cart loans, golf cart payment options, golf cart credit";
      break;
    case 'service':
      specificKeywords = "golf cart repair, golf cart maintenance, golf cart parts, golf cart battery";
      break;
    case 'inventory':
      specificKeywords = "golf cart inventory, new golf carts, used golf carts, golf cart selection";
      break;
  }

  return specificKeywords ? `${baseKeywords}, ${specificKeywords}` : baseKeywords;
}

// Main function to generate complete SEO data
export function generatePageSEO(config: PageSEOConfig): GeneratedSEO {
  const title = extractPageTitle(config);
  const description = generateMetaDescription(config);
  const ogImageData = getOGImageURL(config);
  const keywords = generateKeywords(config);

  return {
    title,
    description,
    ogImage: ogImageData.url,
    ogImageWidth: ogImageData.width,
    ogImageHeight: ogImageData.height,
    keywords
  };
}

// Hook for extracting H1 text from DOM (for runtime use)
export function extractH1TextFromDOM(): string | null {
  if (typeof window === 'undefined') return null;
  
  const h1Element = document.querySelector('h1');
  return h1Element ? h1Element.textContent?.trim() || null : null;
}

// Utility to register page SEO data (can be used in pages)
export function createPageSEOConfig(
  overrides: Partial<PageSEOConfig> = {}
): PageSEOConfig {
  return {
    ...overrides,
    h1Text: overrides.h1Text || extractH1TextFromDOM() || undefined
  };
}