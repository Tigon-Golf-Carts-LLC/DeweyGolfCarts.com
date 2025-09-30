import { Link } from "wouter";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

interface PageBreadcrumbsProps {
  items: BreadcrumbItem[];
  currentPage: string;
}

export default function PageBreadcrumbs({ items, currentPage }: PageBreadcrumbsProps) {
  const allItems = [
    { name: "Home", url: "https://deweygolfcarts.com/" },
    ...items,
    { name: currentPage, url: window.location.href }
  ];

  return (
    <>
      <BreadcrumbSchema items={allItems} />
      <div className="bg-gray-100 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/" data-testid="breadcrumb-home">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              {items.map((item, index) => (
                <div key={index} className="flex items-center">
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href={item.url.replace('https://deweygolfcarts.com', '')} data-testid={`breadcrumb-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        {item.name}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                </div>
              ))}
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage data-testid="breadcrumb-current">{currentPage}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>
    </>
  );
}
