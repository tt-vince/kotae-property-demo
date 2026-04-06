const steps = [
  {
    icon: "map",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    title: "Curated Discovery",
    description:
      "Browse hand-picked properties that meet our rigorous standards for design, location, and amenities. Every listing is personally reviewed by our editorial team.",
  },
  {
    icon: "verified_user",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    title: "Verified Viewings",
    description:
      "Schedule physical or high-definition virtual tours with our certified concierge agents at your convenience — seven days a week, with same-day availability.",
  },
  {
    icon: "key_visualizer",
    iconBg: "bg-tertiary-fixed-dim/20",
    iconColor: "text-tertiary",
    title: "Digital Handover",
    description:
      "Complete your lease and security payments entirely online through our secure, paperless resident portal. Keys on your terms, not ours.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 md:py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-headline font-bold text-on-surface">
            Experience effortless renting
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Our streamlined process removes the friction from finding and
            securing your next premium residence.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step) => (
            <div
              key={step.title}
              className="bg-surface-container-lowest p-8 rounded-lg space-y-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${step.iconBg} flex items-center justify-center ${step.iconColor}`}
              >
                <span className="material-symbols-outlined text-3xl">
                  {step.icon}
                </span>
              </div>
              <h3 className="text-xl font-bold font-headline">{step.title}</h3>
              <p className="text-on-surface-variant leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
