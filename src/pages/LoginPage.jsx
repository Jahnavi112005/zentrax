import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const dashboardPathByRole = {
  "super-admin": "/admin",
  manager: "/manager",
  client: "/client"
};

const demoLogins = [
  { label: "Admin", role: "super-admin", path: "/admin" },
  { label: "Manager", role: "manager", path: "/manager" },
  { label: "Client", role: "client", path: "/client" }
];

const LoginPage = () => {
  const { login, demoLogin, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    try {
      const user = await login({
        email: formData.get("email"),
        password: formData.get("password"),
        rememberMe: formData.get("rememberMe") === "on"
      });

      navigate(dashboardPathByRole[user.role] || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to login.");
    }
  };

  const handleDemoLogin = (role, path) => {
    demoLogin(role);
    navigate(path);
  };

  return (
    <section className="flex min-h-[80vh] items-center bg-[#c49a61] py-12 lg:py-16">
      <div className="section-shell">
        <div className="mx-auto max-w-xl rounded-[8px] border border-[#d7c7ab] bg-[#fffdf7] p-5 shadow-[0_30px_90px_rgba(64,38,14,0.24)] lg:p-8">
          <form onSubmit={handleSubmit} className="rounded-[6px] border-2 border-[#071133] bg-white p-6 text-[#071133] shadow-[12px_12px_0_rgba(7,17,51,0.12)] lg:p-8">
            <div className="text-center">
              <img src="/assets/logo.png" alt="Zentrax Construction" className="mx-auto h-16 w-auto" />
              <p className="mt-5 text-sm font-black uppercase tracking-[0.22em]">Login Portal</p>
              <h2 className="mt-2 font-display text-4xl font-bold">Access Zentrax</h2>
            </div>

            <div className="mt-8 space-y-4">
              <label className="block">
                <span className="text-sm font-black uppercase tracking-[0.12em]">Email Address</span>
                <input
                  name="email"
                  type="email"
                  placeholder="admin@zentrax.com"
                  className="mt-2 w-full rounded-none border-2 border-[#071133] bg-[#fffdf7] px-4 py-3 text-slate-950 outline-none transition focus:border-[#0f766e]"
                  required
                />
              </label>
              <label className="block">
                <span className="text-sm font-black uppercase tracking-[0.12em]">Password</span>
                <input
                  name="password"
                  type="password"
                  placeholder="Enter password"
                  className="mt-2 w-full rounded-none border-2 border-[#071133] bg-[#fffdf7] px-4 py-3 text-slate-950 outline-none transition focus:border-[#0f766e]"
                  required
                />
              </label>
            </div>

            <label className="mt-5 flex items-center gap-3 text-sm font-semibold">
              <input name="rememberMe" type="checkbox" className="h-4 w-4 accent-[#0f766e]" />
              Remember me
            </label>

            {error ? <p className="mt-4 border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</p> : null}

            <button className="mt-6 w-full border-2 border-[#071133] bg-[#071133] px-5 py-3 text-base font-black uppercase tracking-[0.12em] text-white transition hover:bg-[#0f766e]" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Login"}
            </button>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">
              <span>Role detection happens automatically.</span>
              <Link to="/forgot-password" className="text-[#0f766e] underline underline-offset-4">
                Forgot Password
              </Link>
            </div>

            <div className="mt-8 border-t-2 border-[#071133] pt-6">
              <p className="text-center text-sm font-black uppercase tracking-[0.18em]">Duplicate Login</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {demoLogins.map((item) => (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => handleDemoLogin(item.role, item.path)}
                    className="border-2 border-[#071133] bg-[#fffdf7] px-4 py-3 text-sm font-black uppercase tracking-[0.08em] transition hover:bg-[#0f766e] hover:text-white"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default LoginPage;
