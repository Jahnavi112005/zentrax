const ProjectTimeline = ({ timeline = [] }) => (
  <div className="space-y-4">
    {timeline.map((item) => (
      <div key={item.stage} className="glass-card p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h4 className="font-display text-lg font-semibold text-white">{item.stage}</h4>
          <span className="text-sm text-teal">{item.progress || 0}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/10">
          <div className="h-2 rounded-full bg-gradient-to-r from-teal to-cyan-300" style={{ width: `${item.progress || 0}%` }} />
        </div>
        <p className="mt-3 text-sm text-slate-300">{item.notes || "Stage notes will appear here."}</p>
        <p className="mt-2 text-xs uppercase tracking-[0.28em] text-slate-500">
          {item.date ? new Date(item.date).toLocaleDateString() : "Pending date"}
        </p>
      </div>
    ))}
  </div>
);

export default ProjectTimeline;

