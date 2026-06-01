import { services } from "../data/site";
import SectionTitle from "../components/SectionTitle";

const ServicesPage = () => (
  <section className="section-shell py-20">
    <SectionTitle eyebrow="Services" title="Property, development, and construction services aligned with the reference site." />
    <div className="mt-10 grid gap-6 lg:grid-cols-2">
      {services.map((service) => (
        <div key={service.title} className="public-card p-8">
          <h3 className="font-display text-4xl font-semibold text-slate-950">{service.title}</h3>
          <p className="mt-4 text-lg leading-8 text-slate-600">{service.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default ServicesPage;
