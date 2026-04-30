import { Card } from './Card';
import { Button } from './Button';

export function PropertyCard({ title, location, price, beds, baths, Img }) {
  return (
    <Card hoverable className="flex flex-col h-full overflow-hidden">
      {/* Placeholder Image Area */}
      <div className="w-full h-48 bg-gradient-to-br from-surface to-background border border-border rounded-md mb-4 flex items-center justify-center">
        {/* <span className="text-text-secondary text-sm">Property Image</span> */}
        <img src={Img} alt="" className='w-full h-48 rounded-sm' />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-text-primary mb-1">
          {title}
        </h3>
        <p className="text-text-secondary text-sm mb-4">
          {location}
        </p>

        {/* Price and Details */}
        <div className="mb-4 flex-grow">
          <p className="text-2xl font-bold text-accent mb-3">
            ₦{price.toLocaleString()}
          </p>
          <div className="flex gap-4 text-sm text-text-secondary">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-text-primary">{beds}</span>
              <span>Beds</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-semibold text-text-primary">{baths}</span>
              <span>Baths</span>
            </div>
          </div>
        </div>

        {/* Button */}
        <Button variant="secondary" size="sm" className="w-full">
          View Details
        </Button>
      </div>
    </Card>
  );
}
