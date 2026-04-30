import { Section } from './Section';
import { PropertyCard } from './PropertyCard';

const properties = [
  {
    id: 1,
    Img: "/property1.jpg",
    title: 'Well finished 4 Bedroom Fully Detached Duplex for sale',
    location: 'Chevron, Lekki Lagos',
    price: 220000000,
    beds: 4,
    baths: 4,
  },
  {
    id: 2,
    Img: "/property2.jpg",
    title: 'Four Bedroom detached Duplex with BQ',
    location: 'opebi, Ikeja',
    price: 300000000,
    beds: 4,
    baths: 4,
  },
  {
    id: 3,
    Img: "/property3.jpg",

    title: 'An elegant 4bedroom terrace duplex + BQ',
    location: 'Lekki County, MEGAMOND.',
    price: 170000000,
    beds: 4,
    baths: 4,
  },
];

export function FeaturedProperties() {
  return (
    <Section id="properties" className="bg-background">
      {/* Header */}
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Featured <span className="text-accent">Properties</span>
        </h2>
        <p className="text-lg text-text-secondary max-w-2xl">
          Handpicked luxury properties verified for authenticity and value.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((property) => (
          <PropertyCard key={property.id} {...property} />
        ))}
      </div>
    </Section>
  );
}
