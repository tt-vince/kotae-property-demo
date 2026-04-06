export type PropertyBadge = "New Listing" | "Curated Choice" | "Hot Property";

export interface Property {
  id: string;
  slug: string;
  title: string;
  price: number;
  priceLabel: string;
  neighborhood: string;
  city: string;
  state: string;
  location: string;
  beds: number;
  baths: number;
  sqft: number | null;
  amenity: string;
  amenityIcon: string;
  badge: PropertyBadge;
  image: string;
  description: string;
}

export const properties: Property[] = [
  {
    id: "1",
    slug: "the-serene-loft",
    title: "The Serene Loft",
    price: 4200,
    priceLabel: "$4,200/mo",
    neighborhood: "West Village",
    city: "New York",
    state: "NY",
    location: "West Village, New York",
    beds: 2,
    baths: 2,
    sqft: 1450,
    amenity: "1,450 sqft",
    amenityIcon: "square_foot",
    badge: "New Listing",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    description:
      "A bright, airy loft in the heart of West Village with soaring ceilings, polished concrete floors, and a chef's kitchen opening onto a private terrace. Walking distance to the High Line and Hudson River Park.",
  },
  {
    id: "2",
    slug: "brickstone-penthouse",
    title: "Brickstone Penthouse",
    price: 6800,
    priceLabel: "$6,800/mo",
    neighborhood: "Arts District",
    city: "Los Angeles",
    state: "CA",
    location: "Arts District, Los Angeles",
    beds: 3,
    baths: 3,
    sqft: 2100,
    amenity: "City Views",
    amenityIcon: "location_city",
    badge: "Curated Choice",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    description:
      "Industrial-chic penthouse perched above the Arts District with exposed brick, warehouse-style windows, and wraparound terrace views of the Downtown LA skyline. Features a private rooftop deck and two-car garage.",
  },
  {
    id: "3",
    slug: "azure-vista-villa",
    title: "Azure Vista Villa",
    price: 12500,
    priceLabel: "$12,500/mo",
    neighborhood: "Coconut Grove",
    city: "Miami",
    state: "FL",
    location: "Coconut Grove, Miami",
    beds: 5,
    baths: 4,
    sqft: 4200,
    amenity: "Private Pool",
    amenityIcon: "pool",
    badge: "Hot Property",
    image:
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=800&q=80",
    description:
      "An estate-level villa surrounded by mature tropical landscaping, anchored by a 50-foot infinity pool. Seamless indoor-outdoor living with disappearing glass walls, a professional outdoor kitchen, and direct Biscayne Bay access.",
  },
  {
    id: "4",
    slug: "the-pine-retreat",
    title: "The Pine Retreat",
    price: 4200,
    priceLabel: "$4,200/mo",
    neighborhood: "Red Mountain",
    city: "Aspen",
    state: "CO",
    location: "Aspen, Colorado",
    beds: 3,
    baths: 2,
    sqft: 1800,
    amenity: "Mountain Views",
    amenityIcon: "landscape",
    badge: "New Listing",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
    description:
      "A Scandinavian-inspired chalet tucked into the pines at 8,000 feet, featuring floor-to-ceiling windows framing the Maroon Bells. Includes ski-in/ski-out access, a wood-burning fireplace, and heated stone floors.",
  },
  {
    id: "5",
    slug: "azure-horizon",
    title: "Azure Horizon",
    price: 6800,
    priceLabel: "$6,800/mo",
    neighborhood: "Point Dume",
    city: "Malibu",
    state: "CA",
    location: "Malibu, California",
    beds: 2,
    baths: 2,
    sqft: 1350,
    amenity: "Beachfront",
    amenityIcon: "waves",
    badge: "Curated Choice",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    description:
      "A beachfront retreat perched on Point Dume with unobstructed Pacific views from every room. Features a chef's kitchen, floor-to-ceiling glass doors opening to a private deck, and direct beach access via private staircase.",
  },
  {
    id: "6",
    slug: "the-meridian",
    title: "The Meridian",
    price: 9400,
    priceLabel: "$9,400/mo",
    neighborhood: "River North",
    city: "Chicago",
    state: "IL",
    location: "River North, Chicago",
    beds: 3,
    baths: 2,
    sqft: 2200,
    amenity: "City Views",
    amenityIcon: "location_city",
    badge: "Hot Property",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    description:
      "A full-floor residence in a landmark glass tower above the Chicago River, offering 270-degree views from Lake Michigan to the Loop. Features a private terrace, concierge-level building services, and a dedicated home office suite.",
  },
];

export const heroProperties = properties.slice(0, 3);
