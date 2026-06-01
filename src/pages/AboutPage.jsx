import SectionTitle from "../components/SectionTitle";

const AboutPage = () => (
  <section className="section-shell py-20">
    <SectionTitle
      eyebrow="About Zentrax"
      title="Building Trust Through Quality Construction"
      description="Zentrax Construction focuses on creating modern and reliable residential and commercial spaces designed for long-term value."
    />
    <div className="mt-10 grid gap-6 lg:grid-cols-3">
      {["Our Vision", "Our Mission", "Why Zentrax?"].map((item) => (
        <div key={item} className="public-card p-8">
          <h3 className="font-display text-3xl font-semibold text-slate-950">{item}</h3>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            We combine innovation, structural strength, attention to detail, and timely execution to deliver spaces that stand the test of time.
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default AboutPage;
