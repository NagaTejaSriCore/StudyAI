
function StatsBar({ tasks }) {
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In-Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const stats = [
    {
      label: "Total Tasks",
      count: totalTasks,
    },
    {
      label: "Pending",
      count: pendingTasks,
    },
    {
      label: "In Progress",
      count: inProgressTasks,
    },
    {
      label: "Completed",
      count: completedTasks,
    },
  ];

  return (
    <div className="stats-bar">
      {stats.map((stat) => (
        <div className="stat-card" key={stat.label}>
          <h2>{stat.count}</h2>
          <p>{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

export default StatsBar;
