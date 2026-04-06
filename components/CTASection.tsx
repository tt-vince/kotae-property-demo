export default function CTASection() {
  return (
    <section className="px-6 py-12 md:hidden">
      <div className="bg-primary-container rounded-lg p-8 text-center">
        <h3 className="font-headline text-2xl font-bold text-on-primary-fixed mb-4">
          Ready to find your home?
        </h3>
        <p className="text-on-primary-fixed-variant mb-8 text-sm leading-relaxed">
          Join our exclusive list for early access to premium listings and
          curated neighborhoods.
        </p>
        <button className="w-full bg-surface-container-lowest text-primary font-bold h-12 rounded-full shadow-md active:scale-95 transition-all">
          Sign Up Now
        </button>
      </div>
    </section>
  );
}
