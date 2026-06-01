import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
  { label: "Book Appointment", to: "/book-appointment" }
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-white/95 shadow-[0_16px_40px_rgba(0,0,0,0.08)] backdrop-blur-xl">
      <div className="section-shell flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/assets/logo.png" alt="Zentrax" className="h-12 w-auto" />
          <div>
            <p className="font-display text-2xl font-semibold text-slate-900">Zentrax Construction</p>
            <p className="text-xs uppercase tracking-[0.3em] text-[#b68d56]">Trusted Construction Excellence</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-semibold tracking-[0.08em] transition ${
                  isActive ? "text-[#0f766e]" : "text-slate-700 hover:text-slate-950"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/login" className="secondary-btn">
            {user ? "Dashboard" : "Login"}
          </Link>
        </div>

        <button onClick={() => setOpen((prev) => !prev)} className="text-3xl text-slate-900 lg:hidden">
          {open ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {open && (
        <div className="section-shell space-y-3 pb-4 lg:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className="block rounded-2xl border border-[#eadcc3] bg-white px-4 py-3 text-slate-800"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/login" className="primary-btn w-full" onClick={() => setOpen(false)}>
            {user ? "Dashboard" : "Login"}
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
