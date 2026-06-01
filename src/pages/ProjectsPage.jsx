import { featuredProjects } from "../data/site";
import SectionTitle from "../components/SectionTitle";

const ProjectsPage = () => (
  <section className="section-shell py-20">
    <SectionTitle eyebrow="Projects" title="A project gallery shaped around the reference Zentrax website." />
    <div className="mt-10 grid gap-6 lg:grid-cols-3">
      {featuredProjects.map((project) => (
        <div key={project.title} className="overflow-hidden rounded-[26px] bg-white shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
          <img src={project.image} alt={project.title} className="h-72 w-full object-cover" />
          <div className="p-6">
            <p className="text-xs uppercase tracking-[0.32em] text-[#b68d56]">{project.category}</p>
            <h3 className="mt-3 font-display text-3xl font-semibold text-slate-950">{project.title}</h3>
            <p className="mt-2 text-slate-600">
              {project.location} • {project.area}
            </p>
            <p className="mt-4 leading-7 text-slate-600">{project.description}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default ProjectsPage;
