import Image from "next/image";
import type { Property } from "@/dummy/properties";
import { cn } from "@/lib/utils";

const badgeStyles: Record<Property["badge"], string> = {
  "New Listing":
    "bg-secondary-container/90 text-on-secondary-container",
  "Curated Choice":
    "bg-tertiary-fixed-dim/90 text-on-tertiary-fixed",
  "Hot Property":
    "bg-secondary-container/90 text-on-secondary-container",
};

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="group cursor-pointer">
      {/* Image */}
      <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-5 md:mb-6">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110 group-active:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Badge */}
        <div
          className={cn(
            "absolute top-4 left-4 backdrop-blur px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider",
            badgeStyles[property.badge]
          )}
        >
          {property.badge}
        </div>

        {/* Favourite button */}
        <button className="absolute bottom-4 right-4 h-10 w-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all">
          <span className="material-symbols-outlined text-xl">favorite</span>
        </button>
      </div>

      {/* Info */}
      <div className="space-y-2">
        <div className="flex justify-between items-start gap-2">
          <h4 className="text-lg md:text-xl font-bold font-headline group-hover:text-primary transition-colors">
            {property.title}
          </h4>
          <p className="text-lg md:text-xl font-bold text-primary shrink-0">
            ${property.price.toLocaleString()}
            <span className="text-sm font-normal text-on-surface-variant">
              /mo
            </span>
          </p>
        </div>

        <p className="text-on-surface-variant flex items-center text-sm">
          <span className="material-symbols-outlined text-sm mr-1">
            location_on
          </span>
          {property.location}
        </p>

        <div className="flex flex-wrap gap-3 md:gap-4 pt-2 text-sm text-outline">
          <span className="flex items-center">
            <span className="material-symbols-outlined text-lg mr-1">bed</span>
            {property.beds} Bed
          </span>
          <span className="flex items-center">
            <span className="material-symbols-outlined text-lg mr-1">
              bathtub
            </span>
            {property.baths} Bath
          </span>
          <span className="flex items-center">
            <span className="material-symbols-outlined text-lg mr-1">
              {property.amenityIcon}
            </span>
            {property.amenity}
          </span>
        </div>
      </div>
    </div>
  );
}
