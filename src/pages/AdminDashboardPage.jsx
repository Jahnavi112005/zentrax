import { useEffect, useMemo, useState } from "react";
import api from "../lib/api";

const emptyManager = {
  name: "",
  email: "",
  password: "",
  phone: "",
  company: "",
  designation: ""
};

const AdminDashboardPage = () => {
  const [managers, setManagers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [managerForm, setManagerForm] = useState(emptyManager);
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [status, setStatus] = useState("");

  const selectedProject = useMemo(
    () => projects.find((project) => project._id === selectedProjectId),
    [projects, selectedProjectId]
  );

  const fetchDashboard = async () => {
    const [managerRes, projectRes] = await Promise.all([api.get("/users?role=manager"), api.get("/projects")]);

    setManagers(managerRes.data);
    setProjects(projectRes.data);

    if (!selectedProjectId && projectRes.data[0]) {
      setSelectedProjectId(projectRes.data[0]._id);
    }
  };

  const fetchMessages = async (projectId) => {
    if (!projectId) {
      setMessages([]);
      return;
    }

    const { data } = await api.get(`/messages/${projectId}`);
    setMessages(data);
  };

  useEffect(() => {
    fetchDashboard().catch(() => setStatus("Unable to load admin dashboard."));
  }, []);

  useEffect(() => {
    fetchMessages(selectedProjectId).catch(() => setMessages([]));
  }, [selectedProjectId]);

  const handleCreateManager = async (event) => {
    event.preventDefault();
    await api.post("/users", { ...managerForm, role: "manager" });
    setManagerForm(emptyManager);
    setStatus("Manager added successfully.");
    fetchDashboard();
  };

  const handleRemoveManager = async (managerId) => {
    await api.delete(`/users/${managerId}`);
    setStatus("Manager removed successfully.");
    fetchDashboard();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-teal">Admin Dashboard</p>
        <h1 className="mt-2 font-display text-4xl font-bold">Manager control and project review</h1>
        <p className="mt-3 max-w-3xl text-slate-300">
          Add or remove managers, review manager-client conversations, and check project updates shared for clients and
          the website.
        </p>
      </div>

      {status ? <p className="rounded-2xl border border-teal/40 bg-teal/10 px-4 py-3 text-sm text-teal">{status}</p> : null}

      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <form onSubmit={handleCreateManager} className="glass-card space-y-4 p-6">
          <h2 className="font-display text-2xl font-semibold">Add Manager</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {["name", "email", "password", "phone", "company", "designation"].map((field) => (
              <input
                key={field}
                value={managerForm[field]}
                onChange={(event) => setManagerForm((prev) => ({ ...prev, [field]: event.target.value }))}
                placeholder={field}
                type={field === "password" ? "password" : field === "email" ? "email" : "text"}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 capitalize"
                required={["name", "email", "password"].includes(field)}
              />
            ))}
          </div>
          <button className="primary-btn" type="submit">
            Add Manager
          </button>
        </form>

        <div className="glass-card p-6">
          <h2 className="font-display text-2xl font-semibold">Managers</h2>
          <div className="mt-4 space-y-3">
            {managers.length ? (
              managers.map((manager) => (
                <div key={manager._id} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-white">{manager.name}</p>
                    <p className="text-sm text-slate-300">{manager.email}</p>
                    <p className="text-sm text-slate-400">{manager.designation || "Manager"}</p>
                  </div>
                  <button type="button" onClick={() => handleRemoveManager(manager._id)} className="secondary-btn border-rose-400 text-rose-300 hover:bg-rose-500 hover:text-white">
                    Remove
                  </button>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-400">No managers added yet.</p>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-card p-6">
          <h2 className="font-display text-2xl font-semibold">Projects Added For Website And Client</h2>
          <select
            value={selectedProjectId}
            onChange={(event) => setSelectedProjectId(event.target.value)}
            className="mt-4 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
          >
            <option value="">Select project</option>
            {projects.map((project) => (
              <option key={project._id} value={project._id}>
                {project.name}
              </option>
            ))}
          </select>

          {selectedProject ? (
            <div className="mt-5 space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div>
                <p className="text-sm text-slate-400">Project</p>
                <h3 className="font-display text-2xl font-semibold text-white">{selectedProject.name}</h3>
              </div>
              <p className="leading-7 text-slate-300">{selectedProject.description}</p>
              <div className="grid gap-3 text-sm sm:grid-cols-2">
                <p>
                  <span className="text-slate-400">Manager:</span> {selectedProject.manager?.name || "Not assigned"}
                </p>
                <p>
                  <span className="text-slate-400">Client:</span> {selectedProject.client?.name || "Not assigned"}
                </p>
                <p>
                  <span className="text-slate-400">Status:</span> {selectedProject.status}
                </p>
                <p>
                  <span className="text-slate-400">Progress:</span> {selectedProject.progressPercentage || 0}%
                </p>
                <p>
                  <span className="text-slate-400">Images:</span> {selectedProject.images?.length || 0}
                </p>
                <p>
                  <span className="text-slate-400">Documents:</span> {selectedProject.documents?.length || 0}
                </p>
              </div>
            </div>
          ) : (
            <p className="mt-5 text-sm text-slate-400">No project selected.</p>
          )}
        </div>

        <div className="glass-card p-6">
          <h2 className="font-display text-2xl font-semibold">Manager And Client Conversation</h2>
          <p className="mt-2 text-sm text-slate-400">
            Select a project to review the conversation between the assigned manager and client.
          </p>
          <div className="mt-5 max-h-[460px] space-y-3 overflow-y-auto pr-2">
            {messages.length ? (
              messages.map((message) => (
                <div key={message._id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-white">
                      {message.sender?.name || "User"} <span className="text-sm font-normal text-slate-400">({message.sender?.role})</span>
                    </p>
                    <p className="text-xs text-slate-500">{new Date(message.createdAt).toLocaleString()}</p>
                  </div>
                  <p className="mt-2 text-slate-300">{message.content}</p>
                </div>
              ))
            ) : (
              <p className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-400">
                No conversation found for this project.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
