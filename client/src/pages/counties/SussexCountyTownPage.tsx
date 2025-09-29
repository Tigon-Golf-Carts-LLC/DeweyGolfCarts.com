import { useParams, useLocation } from "wouter";
import { useEffect } from "react";
import LocationPageTemplate from "@/pages/locations/LocationPageTemplate";
import { SUSSEX_COUNTY_MUNICIPALITIES } from "@/data/sussexCountyMunicipalities";

export default function SussexCountyTownPage() {
  const params = useParams<{ townSlug: string }>();
  const [, setLocation] = useLocation();
  const townSlug = params.townSlug;

  // Find the municipality by slug
  const municipality = SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === townSlug);

  // If municipality not found, redirect to Sussex County page
  useEffect(() => {
    if (!municipality) {
      setLocation("/sussex-county-delaware");
    }
  }, [municipality, setLocation]);

  // If no municipality found, don't render anything (redirect will happen)
  if (!municipality) {
    return null;
  }

  // Render the location page using the existing template
  return <LocationPageTemplate municipality={municipality} />;
}