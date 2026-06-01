import { useEffect, useMemo, useState } from "react";
import api from "../lib/api";
import ProjectTimeline from "../components/ProjectTimeline";
import ChatPanel from "../components/ChatPanel";

const ClientDashboardPage = () => {
  const [projects, setProjects] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({ project: "", subject: "", description: "", priority: "medium" });
  const [status, setStatus] = useState("");

  const fetchData = async () => {
    const [projectsRes, ticketsRes] = await Promise.all([api.get("/projects"), api.get("/tickets")]);
    setProjects(projectsRes.data);
    setTickets(ticketsRes.data);
  };

  useEffect(() => {
    fetchData().catch(() => setStatus("Unable to load client portal."));
  }, []);

  const activeProject = useMemo(() => projects[0], [projects]);

  const handleTicketSubmit = async (event) => {
    event.preventDefault();
    await api.post("/tickets", form);
    setForm({ project: "", subject: "", description: "", priority: "medium" });
    setStatus("Support ticket raised.");
    fetchData();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-teal">Client Dashboard</p>
        <h1 className="mt-2 font-display text-4xl font-bold">Premium project visibility portal</h1>
      </div>

      {status ? <p className="text-sm text-teal">{status}</p> : null}

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="glass-card p-6">
          <h2 className="font-display text-2xl font-semibold">Assigned Projects</h2>
          <div className="mt-4 space-y-5">
            {projects.map((project) => (
              <div key={project._id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-semibold">{project.name}</h3>
                    <p className="text-slate-300">{project.description}</p>
                  </div>
                  <div className="text-sm text-teal">
                    {project.status} • {project.progressPercentage || 0}%
                  </div>
                </div>
                <div className="mt-4 grid gap-4 lg:grid-cols-3">
                  <div className="glass-card p-4">
                    <p className="text-sm text-slate-400">Manager</p>
                    <p className="mt-2 font-semibold text-white">{project.manager?.name}</p>
                    <p className="text-sm text-slate-300">{project.manager?.email}</p>
                  </div>
                  <div className="glass-card p-4">
                    <p className="text-sm text-slate-400">Timeline</p>
                    <p className="mt-2 text-slate-200">
                      {project.startDate ? new Date(project.startDate).toLocaleDateString() : "TBD"} to{" "}
                      {project.endDate ? new Date(project.endDate).toLocaleDateString() : "TBD"}
                    </p>
                  </div>
                  <div className="glass-card p-4">
                    <p className="text-sm text-slate-400">Documents</p>
                    <p className="mt-2 text-slate-200">{project.documents?.length || 0} reports/files available</p>
                  </div>
                </div>
                <div className="mt-6">
                  <ProjectTimeline timeline={project.timeline} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <ChatPanel projectId={activeProject?._id} receiverId={activeProject?.manager?._id} />
          <form onSubmit={handleTicketSubmit} className="glass-card space-y-4 p-6">
            <h2 className="font-display text-2xl font-semibold">Raise Support Ticket</h2>
            <select
              value={form.project}
              onChange={(event) => setForm((prev) => ({ ...prev, project: event.target.value }))}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
              required
            >
              <option value="">Select project</option>
              {projects.map((project) => (
                <option key={project._id} value={project._id}>
                  {project.name}
                </option>
              ))}
            </select>
            <input
              value={form.subject}
              onChange={(event) => setForm((prev) => ({ ...prev, subject: event.target.value }))}
              placeholder="Ticket subject"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
              required
            />
            <textarea
              value={form.description}
              onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
              placeholder="Describe your concern"
              className="min-h-28 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
              required
            />
            <select
              value={form.priority}
              onChange={(event) => setForm((prev) => ({ ...prev, priority: event.target.value }))}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <button className="primary-btn" type="submit">
              Submit Ticket
            </button>
            <div className="space-y-3">
              {tickets.map((ticket) => (
                <div key={ticket._id} className="rounded-2xl bg-white/5 p-3 text-sm">
                  <p className="font-semibold text-white">{ticket.subject}</p>
                  <p className="text-slate-300">{ticket.status}</p>
                </div>
              ))}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboardPage;

