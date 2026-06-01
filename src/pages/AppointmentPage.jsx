import { useState } from "react";
import api from "../lib/api";
import SectionTitle from "../components/SectionTitle";

const AppointmentPage = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const { data } = await api.post("/appointments", payload);
      setStatus(data.message || "Appointment request submitted successfully.");
      event.currentTarget.reset();
    } catch (error) {
      setStatus(error.response?.data?.message || "Unable to submit appointment request.");
    }
  };

  return (
    <section className="section-shell py-20">
      <SectionTitle eyebrow="Book Appointment" title="Schedule your visit with Zentrax" />
      <form onSubmit={handleSubmit} className="public-card mt-10 grid gap-4 p-8 lg:grid-cols-2">
        <input name="name" className="rounded-2xl border border-[#eadcc3] bg-white px-4 py-3" placeholder="Full name" required />
        <input name="email" className="rounded-2xl border border-[#eadcc3] bg-white px-4 py-3" placeholder="Email" required />
        <input name="phone" className="rounded-2xl border border-[#eadcc3] bg-white px-4 py-3" placeholder="Phone number" />
        <input name="service" className="rounded-2xl border border-[#eadcc3] bg-white px-4 py-3" placeholder="Interested service" />
        <input name="appointmentDate" type="date" className="rounded-2xl border border-[#eadcc3] bg-white px-4 py-3 lg:col-span-2" />
        <textarea
          name="message"
          className="min-h-36 rounded-2xl border border-[#eadcc3] bg-white px-4 py-3 lg:col-span-2"
          placeholder="Project brief"
        />
        <button className="primary-btn w-fit" type="submit">
          Submit Appointment
        </button>
        {status ? <p className="text-sm text-teal lg:col-span-2">{status}</p> : null}
      </form>
    </section>
  );
};

export default AppointmentPage;
