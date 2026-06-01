import { useEffect, useState } from "react";
import api from "../lib/api";
import ProjectTimeline from "../components/ProjectTimeline";

const ManagerDashboardPage = () => {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("");

  const fetchProjects = async () => {
    const { data } = await api.get("/projects");
    setProjects(data);
  };

  useEffect(() => {
    fetchProjects().catch(() => setStatus("Unable to load assigned projects."));
  }, []);

  const handleStageUpdate = async (projectId, stage) => {
    await api.post(`/projects/${projectId}/timeline`, {
      stage,
      progress: 100,
      notes: `${stage} updated by manager.`,
      date: new Date().toISOString()
    });
    setStatus("Project stage updated.");
    fetchProjects();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-teal">Manager Dashboard</p>
        <h1 className="mt-2 font-display text-4xl font-bold">Assigned construction oversight</h1>
      </div>
      {status ? <p className="text-sm text-teal">{status}</p> : null}
      <div className="space-y-6">
        {projects.map((project) => (
          <div key={project._id} className="glass-card p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h2 className="font-display text-2xl font-semibold">{project.name}</h2>
                <p className="mt-2 max-w-3xl text-slate-300">{project.description}</p>
                <p className="mt-3 text-sm text-teal">
                  Client: {project.client?.name} • Progress: {project.progressPercentage || 0}%
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {project.timeline?.slice(0, 3).map((item) => (
                  <button key={item.stage} className="secondary-btn" onClick={() => handleStageUpdate(project._id, item.stage)}>
                    Complete {item.stage}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
              <ProjectTimeline timeline={project.timeline} />
              <div className="space-y-4">
                <div className="glass-card p-4">
                  <h3 className="font-display text-xl font-semibold">Milestones</h3>
                  <div className="mt-3 space-y-3">
                    {project.milestones?.length ? (
                      project.milestones.map((milestone) => (
                        <div key={milestone._id} className="rounded-2xl bg-white/5 p-3 text-sm text-slate-300">
                          <p className="font-semibold text-white">{milestone.title}</p>
                          <p>{milestone.description}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-slate-400">No milestones added yet.</p>
                    )}
                  </div>
                </div>
                <div className="glass-card p-4">
                  <h3 className="font-display text-xl font-semibold">Uploads</h3>
                  <p className="mt-3 text-sm text-slate-300">
                    Use the `/api/projects/:id/assets` and `/api/projects/reports` endpoints to upload photos and reports from the manager workflow.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManagerDashboardPage;

