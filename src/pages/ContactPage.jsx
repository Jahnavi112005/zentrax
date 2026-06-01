import { useState } from "react";
import SectionTitle from "../components/SectionTitle";

const ContactPage = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <section className="bg-slate-950 py-20 text-white">
      <div className="section-shell">
        <SectionTitle eyebrow="Contact" title="Let’s Talk About Your Project" description="Whether you're planning a new build or looking for expert guidance, our team is ready to help you move forward with confidence." />
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="section-shell lg:contents">
        <div className="public-card p-8">
          <p className="text-lg leading-8 text-slate-700">
            Krishana Building, Bogadi 2nd Stage, Mysuru. Call us on +91 72046 56119 or email zentrax1234@gmail.com to begin your discussion.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="public-card space-y-4 p-8">
          <input className="w-full rounded-2xl border border-[#eadcc3] bg-white px-4 py-3 text-slate-900" placeholder="Your name" required />
          <input className="w-full rounded-2xl border border-[#eadcc3] bg-white px-4 py-3 text-slate-900" placeholder="Email address" required />
          <textarea className="min-h-36 w-full rounded-2xl border border-[#eadcc3] bg-white px-4 py-3 text-slate-900" placeholder="Tell us about your project" required />
          <button className="primary-btn" type="submit">
            Send Message
          </button>
          {sent ? <p className="text-sm text-[#0f766e]">Message captured. Connect this form to your CRM or email workflow.</p> : null}
        </form>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
