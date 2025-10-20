// Dewey Beach Golf Carts - Professional Showroom Background Images
// 12 new professional Dewey Beach Golf Carts showroom images with branded representative

import image1 from "@assets/DEWEY BEACH GOLF CARTS - DEWEY GOLF CARTS - LSV-NEV-UTV-ATV-MSV-PTV-MSV-GOLF CARTS_1759168704571.png";
import image2 from "@assets/DEWEY BEACH GOLF CARTS - DEWEY GOLF CARTS - LSV-NEV-UTV-ATV-MSV-PTV-MSV-GOLF CARTS 2_1759168704571.png";
import image3 from "@assets/DEWEY BEACH GOLF CARTS - DEWEY GOLF CARTS - LSV-NEV-UTV-ATV-MSV-PTV-MSV-GOLF CARTS 1_1759168704572.png";
import image4 from "@assets/DEWEY BEACH GOLF CARTS - DEWEY GOLF CARTS - LSV-NEV-UTV-ATV-MSV-PTV-MSV-GOLF CARTS 3_1759168704568.png";
import image5 from "@assets/DEWEY BEACH GOLF CARTS - DEWEY GOLF CARTS - LSV-NEV-UTV-ATV-MSV-PTV-MSV-GOLF CARTS 4_1759168704569.png";
import image6 from "@assets/DEWEY BEACH GOLF CARTS - DEWEY GOLF CARTS - LSV-NEV-UTV-ATV-MSV-PTV-MSV-GOLF CARTS 5_1759168704569.png";
import image7 from "@assets/DEWEY BEACH GOLF CARTS - DEWEY GOLF CARTS - LSV-NEV-UTV-ATV-MSV-PTV-MSV-GOLF CARTS 6_1759168704569.png";
import image8 from "@assets/DEWEY BEACH GOLF CARTS - DEWEY GOLF CARTS - LSV-NEV-UTV-ATV-MSV-PTV-MSV-GOLF CARTS 8_1759168704570.png";
import image9 from "@assets/DEWEY BEACH GOLF CARTS - DEWEY GOLF CARTS - LSV-NEV-UTV-ATV-MSV-PTV-MSV-GOLF CARTS 9_1759168704570.png";
import image10 from "@assets/DEWEY BEACH GOLF CARTS - DEWEY GOLF CARTS - LSV-NEV-UTV-ATV-MSV-PTV-MSV-GOLF CARTS 10_1759168704570.png";
import image11 from "@assets/DEWEY BEACH GOLF CARTS - DEWEY GOLF CARTS - LSV-NEV-UTV-ATV-MSV-PTV-MSV-GOLF CARTS 11_1759168704571.png";
import image12 from "@assets/DEWEY BEACH GOLF CARTS - DEWEY GOLF CARTS - LSV-NEV-UTV-ATV-MSV-PTV-MSV-GOLF CARTS 13_1759168704571.png";

export const backgroundImages = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
  image9,
  image10,
  image11,
  image12,
];

// Page-specific background image assignments for consistency
export const pageBackgrounds = {
  home: image1,           // Dewey Beach Golf Carts main showroom with representative
  inventory: image4,      // Dewey Beach Golf Carts professional showroom display
  rentals: image5,        // Dewey Beach Golf Carts coastal showroom view
  services: image6,       // Dewey Beach Golf Carts service-focused interior
  about: image7,          // Dewey Beach Golf Carts welcoming showroom
  contact: image8,        // Dewey Beach Golf Carts customer service area
  showroom: image9,       // Dewey Beach Golf Carts premium showroom experience
  denago: image10,        // Dewey Beach Golf Carts with professional atmosphere
  evolution: image11,     // Dewey Beach Golf Carts upscale interior
  vehicle: image12,       // Dewey Beach Golf Carts individual vehicle display
  vehicleDetail: image2,  // Dewey Beach Golf Carts premium showcase
  counties: image3,       // Dewey Beach Golf Carts for county pages
  locations: image7,      // Dewey Beach Golf Carts for location pages
  financing: image8,      // Dewey Beach Golf Carts for financing page
  ecoimpact: image9,      // Dewey Beach Golf Carts for eco page
  default: image1,        // Dewey Beach Golf Carts main showroom as fallback
};

// Function to get background image for a specific page
export const getPageBackground = (pageName: string): string => {
  return pageBackgrounds[pageName as keyof typeof pageBackgrounds] || pageBackgrounds.default;
};

// Function to get a random background image
export const getRandomBackground = (): string => {
  const randomIndex = Math.floor(Math.random() * backgroundImages.length);
  return backgroundImages[randomIndex];
};

// Function to get hero background style with overlay for readability
export const getHeroBackgroundStyle = (pageName: string) => {
  const backgroundImage = getPageBackground(pageName);
  return {
    backgroundImage: `linear-gradient(rgba(14, 46, 85, 0.65), rgba(14, 46, 85, 0.65)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};

// Function to get lighter background style for content sections
export const getLightBackgroundStyle = (pageName: string) => {
  const backgroundImage = getPageBackground(pageName);
  return {
    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};