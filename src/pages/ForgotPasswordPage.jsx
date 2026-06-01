import { useState } from "react";
import api from "../lib/api";

const ForgotPasswordPage = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    try {
      const { data } = await api.post("/auth/forgot-password", {
        email: formData.get("email")
      });
      setStatus(data.message);
    } catch (error) {
      setStatus(error.response?.data?.message || "Unable to process request.");
    }
  };

  return (
    <section className="section-shell flex min-h-[80vh] items-center justify-center py-16">
      <form onSubmit={handleSubmit} className="glass-card w-full max-w-lg space-y-5 p-8">
        <h1 className="font-display text-4xl font-bold">Forgot Password</h1>
        <p className="text-slate-300">Enter your email to initiate the password reset flow.</p>
        <input name="email" type="email" placeholder="Email address" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3" required />
        <button className="primary-btn w-full" type="submit">
          Continue
        </button>
        {status ? <p className="text-sm text-teal">{status}</p> : null}
      </form>
    </section>
  );
};

export default ForgotPasswordPage;

