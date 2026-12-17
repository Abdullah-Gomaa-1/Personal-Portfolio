import SectionHeader from "./SectionHeader";
import { servicesData } from "../data/servicesData";

function ServicesSection() {
  return (
    <section
      id="services"
      className="py-section-y px-section-x border-t border-border-subtle"
    >
      <SectionHeader
        subtitle="WHAT I OFFER"
        title="My"
        highlight="Services."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {servicesData.map((service) => {
          const ServiceIcon = service.icon;
          return (
            <div
              key={service.id}
              className="p-8 bg-bg-surface border border-border-subtle hover:border-accent hover:bg-card-hover rounded-card transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-btn bg-accent/15 text-accent group-hover:bg-accent group-hover:text-text-primary flex items-center justify-center mb-6 transition-colors duration-300">
                <ServiceIcon className="text-2xl" />
              </div>
              <h3 className="text-card-title font-bold text-text-primary mb-3">
                {service.title}
              </h3>
              <p className="text-nav text-text-muted leading-relaxed">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ServicesSection;