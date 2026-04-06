import { properties } from "@/dummy/properties";
import PropertyCard from "./PropertyCard";

export default function PropertiesSection() {
  return (
    <section className="py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-4 md:gap-6">
          <div className="space-y-3 md:space-y-4">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-headline font-bold text-on-surface">
              The Editorial Selection
            </h2>
            <p className="text-on-surface-variant">
              Featured homes that embody character and contemporary elegance.
            </p>
          </div>
          <button className="text-tertiary font-semibold flex items-center border-b-2 border-transparent hover:border-tertiary transition-all pb-1 shrink-0">
            View all collections
            <span className="material-symbols-outlined ml-2 text-sm">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
