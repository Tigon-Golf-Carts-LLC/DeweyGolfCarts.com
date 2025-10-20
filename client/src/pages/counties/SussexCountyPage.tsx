import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, Star, Shield, Truck, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";
import { SUSSEX_COUNTY_MUNICIPALITIES } from "@/data/sussexCountyMunicipalities";

export default function SussexCountyPage() {
  const deweyBeach = SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'dewey-beach')!;
  const majorTowns = SUSSEX_COUNTY_MUNICIPALITIES.filter(m => 
    ['dewey-beach', 'rehoboth-beach', 'bethany-beach', 'lewes', 'georgetown', 'milford', 'seaford'].includes(m.slug)
  );
  const allTownsAlphabetical = SUSSEX_COUNTY_MUNICIPALITIES.sort((a, b) => a.name.localeCompare(b.name));

  const features = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Dewey Beach Headquarters",
      description: "Based in Dewey Beach, serving all Sussex County locations with premium golf carts"
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Free Local Delivery",
      description: "Complimentary delivery service throughout Sussex County, Delaware"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Expert Service",
      description: "Professional sales, rentals, and service for all beach communities"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Premium Electric Carts",
      description: "DENAGO and EVOLUTION street-legal electric golf carts"
    }
  ];

  return (
    <>
      <SEOHead 
        title="Golf Carts for Sale and Rent in Sussex County, Delaware | Dewey Beach Golf Carts"
        description="Explore golf carts for sale, rentals, and services in Sussex County, Delaware. Serving Dewey Beach, Rehoboth Beach, Bethany Beach, Lewes, and more towns near you."
        keywords="Sussex County golf carts, Dewey Beach golf carts, Rehoboth Beach golf carts, Delaware golf cart sales, electric golf carts Sussex County"
        canonicalUrl="https://deweygolfcarts.com/sussex-county-delaware"
        ogType="website"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section 
          className="relative py-20 px-4 text-white overflow-hidden"
          style={getHeroBackgroundStyle('counties')}
        >
          <div className="relative max-w-7xl mx-auto text-center z-10">
            <Badge className="bg-theme-orange text-white px-6 py-2 text-lg font-bold mb-6">
              DEWEY GOLF CARTS
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Golf Carts for Sale and Rent in Sussex County, Delaware
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto">
              Serving Dewey Beach, Rehoboth Beach, Bethany Beach, Lewes, and all 25 towns 
              throughout Sussex County with premium electric golf carts and expert service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:1-844-844-6638">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  <Phone className="w-5 h-5 mr-2" />
                  Call 1-844-844-6638
                </Button>
              </a>
              <Link href="/inventory">
                <Button size="lg" variant="outline" className="bg-white text-gray-900 border-white hover:bg-gray-100">
                  View Available Golf Carts
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Introductory Section */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-6 text-gray-900">
                Sussex County's Premier Golf Cart Dealership
              </h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-xl text-gray-600 mb-6">
                  Based in beautiful Dewey Beach, Dewey Beach Golf Carts is Sussex County's trusted source for 
                  premium electric golf carts. We proudly serve all beach communities and inland towns 
                  throughout Sussex County, Delaware with top-quality DENAGO and EVOLUTION vehicles.
                </p>
                <p className="text-lg text-gray-600">
                  From the bustling beaches of Rehoboth and Bethany to the charming towns of Georgetown 
                  and Milford, we provide comprehensive golf cart solutions including sales, rentals, 
                  service, and parts throughout the county.
                </p>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 mx-auto bg-theme-orange/10 rounded-full flex items-center justify-center mb-4">
                      <div className="text-theme-orange">
                        {feature.icon}
                      </div>
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-center text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Dewey Beach Highlight */}
        <section className="py-16 px-4 bg-gray-100">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <Badge className="bg-theme-orange text-white px-4 py-2 text-sm font-bold mb-4">
                OUR MAIN LOCATION
              </Badge>
              <h3 className="text-3xl font-bold mb-4 text-gray-900">
                Dewey Beach - Our Home Base
              </h3>
              <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">
                Located in the heart of Dewey Beach, our main location serves as the hub for all 
                Sussex County operations. Whether you're visiting the beach or live year-round, 
                we're your local golf cart experts.
              </p>
              <Link href="/sussex-county/dewey-beach">
                <Button className="bg-theme-orange hover:bg-orange-600 text-white">
                  <ArrowRight className="w-4 h-4 mr-2" />
                  Learn More About Dewey Beach Services
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Major Towns */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4 text-gray-900">
                Major Sussex County Communities We Serve
              </h3>
              <p className="text-lg text-gray-600">
                Featured beach and inland communities throughout Sussex County
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-12">
              {majorTowns.map((town) => (
                <Link key={town.slug} href={town.url}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardContent className="p-6 text-center">
                      <h4 className="text-lg font-semibold mb-2 text-gray-900">
                        {town.name}
                      </h4>
                      <p className="text-sm text-gray-600 mb-3">
                        {town.type} • Population: {town.population.toLocaleString()}
                      </p>
                      <Button variant="outline" size="sm" className="w-full">
                        View Golf Cart Services
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* All Towns Grid */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4 text-gray-900">
                All Sussex County Locations
              </h3>
              <p className="text-lg text-gray-600">
                Complete golf cart services available in all 25 Sussex County communities
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {allTownsAlphabetical.map((town) => (
                <Link key={town.slug} href={town.url}>
                  <div className="bg-white rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer text-center">
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">
                      {town.name}
                    </h4>
                    <p className="text-xs text-gray-500">
                      Golf Cart Services
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 px-4 bg-theme-primary text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Explore Sussex County in Style?
            </h3>
            <p className="text-xl mb-8">
              Call us today for golf cart sales, rentals, and service throughout Sussex County, Delaware.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:1-844-844-6638">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now: 1-844-844-6638
                </Button>
              </a>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="bg-white text-gray-900 border-white hover:bg-gray-100">
                  <Mail className="w-5 h-5 mr-2" />
                  Get Quote Online
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}