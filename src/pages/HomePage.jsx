import { useState } from "react";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { blogPosts, featuredProjects, processSteps, services, stats, testimonials } from "../data/site";
import AnimatedCounter from "../components/AnimatedCounter";
import SectionTitle from "../components/SectionTitle";

const HomePage = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedStep, setSelectedStep] = useState(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const activeTestimonial = testimonials[testimonialIndex];

  const showPreviousTestimonial = () => {
    setTestimonialIndex((current) => (current === 0 ? testimonials.length - 1 : current - 1));
  };

  const showNextTestimonial = () => {
    setTestimonialIndex((current) => (current === testimonials.length - 1 ? 0 : current + 1));
  };

  return (
    <div>
      <section
        className="relative min-h-[calc(100vh-92px)] overflow-hidden bg-cover bg-top"
        style={{ backgroundImage: "url('/assets/bg.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#031524]/90 via-[#031524]/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#f8efe0] to-transparent" />
        <div className="section-shell relative grid min-h-[calc(100vh-92px)] items-center gap-10 py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <p className="gold-label mb-5 text-[#d8b878]">Premium Construction Excellence</p>
            <h1 className="font-display text-6xl font-bold leading-[0.98] text-white sm:text-8xl">
              Building Spaces
              <br />
              That Inspire
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
              At Zentrax Construction, we design and build modern living spaces that combine strength, style, and
              functionality. From residential homes to commercial projects, we focus on quality, innovation, and
              long-lasting value.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="/projects" className="primary-btn">
                Explore Projects
              </a>
              <a
                href="/book-appointment"
                className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-5 py-3 font-semibold text-white transition hover:border-[#d8b878] hover:bg-white/15"
              >
                Book Appointment
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {["Quality Workmanship", "Modern Design", "Trusted Delivery"].map((item) => (
                <span key={item} className="premium-outline rounded-full px-4 py-2 text-sm text-slate-100">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="hidden self-end justify-self-end lg:block"
          >
            <div className="w-[360px] rounded-[32px] border border-white/15 bg-white/10 p-5 text-white shadow-[0_30px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d8b878]">Zentrax Signature</p>
              <div className="mt-5 grid gap-4">
                <div className="rounded-[24px] bg-black/20 p-5">
                  <p className="text-sm text-slate-300">Project Focus</p>
                  <p className="mt-2 font-display text-3xl font-semibold">Residential Luxury</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-[24px] bg-black/20 p-5">
                    <p className="text-sm text-slate-300">Completed</p>
                    <p className="mt-2 font-display text-3xl font-semibold">50+</p>
                  </div>
                  <div className="rounded-[24px] bg-black/20 p-5">
                    <p className="text-sm text-slate-300">Ongoing</p>
                    <p className="mt-2 font-display text-3xl font-semibold">10+</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#ffeca962] py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="gold-label mb-4">About Zentrax</p>
            <h2 className="font-display text-5xl font-bold text-slate-950">Crafting Strong Foundations for Tomorrow</h2>
            <p className="mt-6 text-lg leading-8 text-slate-700">
              Established in 2022, Zentrax Construction is committed to delivering reliable and modern construction
              solutions. We focus on creating spaces that combine durability, design, and functionality.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              Our approach is built on trust, quality workmanship, and attention to every detail, ensuring each project
              stands the test of time.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {stats.map((item) => (
              <div key={item.label} className="public-card bg-gradient-to-br from-white to-[#fff8ee] p-7 hover:-translate-y-1">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
                <p className="mt-3 text-slate-700">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#ffeca962] py-20">
        <div className="section-shell">
          <SectionTitle
            eyebrow="Our Projects"
            title="Featured residential work with a premium, practical finish."
            description="The same pattern you liked, refined with a richer presentation and stronger visual polish."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <button
                key={project.title}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group overflow-hidden rounded-[28px] bg-white text-left shadow-[0_16px_40px_rgba(0,0,0,0.08)] transition hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img src={project.image} alt={project.title} className="h-80 w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#0f766e]">
                    {project.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-3xl font-semibold text-slate-950">{project.title}</h3>
                  <p className="mt-2 text-slate-600">
                    {project.location} • {project.area}
                  </p>
                  <p className="mt-4 line-clamp-3 leading-7 text-slate-600">{project.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fcfafa] py-24">
        <div className="section-shell">
          <div className="text-center">
            <h2 className="font-display text-5xl font-bold text-slate-950">Our Services</h2>
            <p className="mt-4 text-lg text-slate-600">Click any service to know more.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="public-card bg-gradient-to-br from-white to-[#fff7ea] p-8 text-center hover:-translate-y-2 hover:border-[#b0833f]"
              >
                <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-[#f6efe3] text-lg font-semibold text-[#0d6b57] shadow-inner">
                  0{index + 1}
                </div>
                <h3 className="font-display text-3xl font-semibold text-slate-950">{service.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#ffeca962] py-24">
        <div className="section-shell">
          <div className="text-center">
            <h2 className="font-display text-5xl font-bold text-slate-950">Our Process</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {processSteps.map((step, index) => (
              <button
                key={step.title}
                type="button"
                onClick={() => setSelectedStep(step)}
                className="public-card bg-gradient-to-br from-white to-[#fff8ef] p-6 text-left hover:-translate-y-1"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#b0833f]">Step {index + 1}</p>
                <h3 className="mt-3 font-display text-3xl font-semibold text-slate-950">{step.title}</h3>
                <p className="mt-3 text-slate-600">{step.summary}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#ffeca962] py-24">
        <div className="section-shell">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#b8860b]">Latest Insights</p>
            <h2 className="mt-3 font-display text-5xl font-bold text-slate-950">Construction & Design Blog</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">
              Expert insights, modern construction ideas, project planning tips, and real estate knowledge.
            </p>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <div key={post.title} className="overflow-hidden rounded-[26px] bg-white shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition hover:-translate-y-2">
                <div className="overflow-hidden">
                  <img src={post.image} alt={post.title} className="h-64 w-full object-cover transition duration-500 hover:scale-105" />
                </div>
                <div className="p-7">
                  <span className="inline-block rounded-full bg-[#0d6b57] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white">
                    {post.category}
                  </span>
                  <h3 className="mt-5 font-display text-3xl font-semibold text-slate-950">{post.title}</h3>
                  <p className="mt-2 text-sm font-medium uppercase tracking-[0.22em] text-[#b0833f]">{post.date}</p>
                  <p className="mt-4 leading-7 text-slate-600">{post.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7efe1] py-24">
        <div className="section-shell">
          <div className="mx-auto max-w-3xl text-center">
            <p className="gold-label mb-4">Client Testimonials</p>
            <h2 className="font-display text-5xl font-bold text-slate-950">What our clients say about Zentrax</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Honest feedback from clients who trusted us with their construction and property goals.
            </p>
          </div>
          <div className="mx-auto mt-12 max-w-4xl">
            <div className="public-card overflow-hidden bg-gradient-to-br from-white to-[#fff8ef]">
              <motion.div
                key={activeTestimonial.author}
                initial={{ opacity: 0, x: 36 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="p-8 text-center sm:p-12"
              >
                <div className="mb-6 flex justify-center gap-1 text-xl text-[#b8860b]" aria-label="Five star rating">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span key={index}>★</span>
                  ))}
                </div>
                <p className="mx-auto max-w-3xl text-xl leading-9 text-slate-700">"{activeTestimonial.quote}"</p>
                <div className="mx-auto mt-8 max-w-md border-t border-[#ead9bb] pt-6">
                  <p className="font-display text-3xl font-semibold text-slate-950">{activeTestimonial.author}</p>
                  <p className="mt-1 text-sm uppercase tracking-[0.24em] text-[#0d6b57]">{activeTestimonial.role}</p>
                </div>
              </motion.div>
            </div>
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={showPreviousTestimonial}
                className="grid h-11 w-11 place-items-center rounded-full border border-[#d8bf8e] bg-white text-slate-900 transition hover:border-[#0f766e] hover:text-[#0f766e]"
                aria-label="Previous testimonial"
              >
                <FiChevronLeft className="text-xl" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((item, index) => (
                  <button
                    key={item.author}
                    type="button"
                    onClick={() => setTestimonialIndex(index)}
                    className={`h-2.5 rounded-full transition ${
                      testimonialIndex === index ? "w-8 bg-[#0f766e]" : "w-2.5 bg-[#d8bf8e]"
                    }`}
                    aria-label={`Show testimonial ${index + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={showNextTestimonial}
                className="grid h-11 w-11 place-items-center rounded-full border border-[#d8bf8e] bg-white text-slate-900 transition hover:border-[#0f766e] hover:text-[#0f766e]"
                aria-label="Next testimonial"
              >
                <FiChevronRight className="text-xl" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-24 text-white">
        <div className="section-shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="gold-label mb-4 text-[#d8b878]">Contact Zentrax</p>
            <h2 className="font-display text-5xl font-bold">Let's Talk About Your Project</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Whether you're planning a new build or looking for expert guidance, our team is ready to help you move
              forward with confidence.
            </p>
            <div className="mt-8 space-y-2 text-slate-300">
              <p>
                <strong className="text-white">Mysuru</strong>
              </p>
              <p>Krishana Building, Bogadi 2nd Stage</p>
              <p>+91 72046 56119</p>
              <p>zentrax1234@gmail.com</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="tel:+917204656119" className="primary-btn">
                Call Now
              </a>
              <a href="/book-appointment" className="secondary-btn border-[#14b8a6] text-[#14b8a6] hover:text-white">
                Book Appointment
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-[24px] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.25)]">
            <iframe
              title="Zentrax location"
              src="https://maps.google.com/maps?q=bogadi%202nd%20stage%20mysuru&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-[320px] w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {selectedProject ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-4" onClick={() => setSelectedProject(null)}>
          <div
            className="relative grid max-w-5xl gap-0 overflow-hidden rounded-[28px] bg-white lg:grid-cols-[1.1fr_0.9fr]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/95 text-slate-900 shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition hover:bg-[#0f766e] hover:text-white"
              aria-label="Close project details"
            >
              <FiX className="text-2xl" />
            </button>
            <div className="p-8 lg:p-10">
              <h3 className="font-display text-4xl font-bold text-slate-950">{selectedProject.title}</h3>
              <div className="my-5 soft-divider" />
              <div className="space-y-2 text-slate-700">
                <p>
                  <strong>Location:</strong> {selectedProject.location}
                </p>
                <p>
                  <strong>Area:</strong> {selectedProject.area}
                </p>
                <p>
                  <strong>Type:</strong> {selectedProject.category}
                </p>
                <p>
                  <strong>Status:</strong> Completed
                </p>
              </div>
              <p className="mt-6 text-lg leading-8 text-slate-600">{selectedProject.description}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                {["Spacious Layout", "Strong Construction", "Natural Ventilation", "Prime Location"].map((feature) => (
                  <span key={feature} className="rounded-full bg-[#eee4d1] px-4 py-2 text-slate-800">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
            <img src={selectedProject.image} alt={selectedProject.title} className="h-full min-h-[320px] w-full object-cover" />
          </div>
        </div>
      ) : null}

      {selectedStep ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-4" onClick={() => setSelectedStep(null)}>
          <div className="max-w-2xl rounded-[28px] bg-white p-8 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <h3 className="font-display text-4xl font-bold text-slate-950">{selectedStep.title}</h3>
            <div className="my-5 soft-divider" />
            <p className="text-lg leading-8 text-slate-600">{selectedStep.description}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default HomePage;
