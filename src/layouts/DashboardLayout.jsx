import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const sidebarByRole = {
  "super-admin": [
    { to: "/admin", label: "Dashboard" },
    { to: "/admin/users", label: "Users" },
    { to: "/admin/projects", label: "Projects" },
    { to: "/admin/content", label: "Content" }
  ],
  manager: [
    { to: "/manager", label: "Dashboard" },
    { to: "/manager/projects", label: "Projects" }
  ],
  client: [
    { to: "/client", label: "Dashboard" },
    { to: "/client/projects", label: "Projects" },
    { to: "/client/support", label: "Support" }
  ]
};

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const links = sidebarByRole[user?.role] || [];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-r border-white/10 bg-slate-900/80 p-6">
          <Link to="/" className="mb-8 block font-display text-2xl font-bold">
            Zentrax
          </Link>
          <div className="glass-card mb-8 p-4">
            <p className="font-semibold">{user?.name}</p>
            <p className="text-sm capitalize text-teal">{user?.role}</p>
          </div>
          <nav className="space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === `/${user?.role === "super-admin" ? "admin" : user?.role}`}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    isActive ? "bg-teal text-slate-950" : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <button onClick={logout} className="secondary-btn mt-8 w-full">
            Logout
          </button>
        </aside>
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

