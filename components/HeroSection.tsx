import Image from "next/image";
import SearchBar from "./SearchBar";

export default function HeroSection() {
  return (
    <section className="relative pt-28 md:pt-32 pb-16 md:pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Text column */}
        <div className="lg:col-span-7 space-y-6 md:space-y-8">
          {/* Pill badge */}
          {/* <div className="inline-flex items-center px-4 py-2 bg-secondary-container text-on-secondary-container rounded-full text-sm font-medium">
            <span
              className="material-symbols-outlined text-sm mr-2"
              style={{
                fontVariationSettings: "'FILL' 1",
                fontSize: "18px",
              }}
            >
              colors_spark
            </span>
            The New Standard in Concierge Living
          </div> */}

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-headline font-extrabold text-on-surface leading-[1.1] tracking-tight">
            Find the home that{" "}
            <em className="text-primary not-italic">fits</em> your life.
          </h1>

          {/* Subheadline */}
          <p className="text-base md:text-lg text-on-surface-variant max-w-xl leading-relaxed">
            Search the most trusted listings, get pre-qualified, and connect with local experts to make your move happen.
          </p>

          {/* Search bar — shown inline on desktop */}
          <div className="w-full">
            <SearchBar />
          </div>
        </div>

        {/* Image cluster — desktop only layout with overlap */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0">
          {/* Main hero image */}
          <div className="relative z-10 w-full aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=900&q=80"
              alt="Luxury modern house exterior with clean architectural lines"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          {/* Overlapping smaller image — desktop only */}
          <div className="absolute -bottom-10 -left-10 z-20 w-3/5 aspect-square rounded-md overflow-hidden border-[12px] border-surface shadow-xl hidden md:block">
            <Image
              src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80"
              alt="Beautiful house exterior with lush front garden"
              fill
              className="object-cover"
              sizes="30vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
