
function TaskCard({ task }) {
  const priorityColor = {
    high: "red",
    medium: "orange",
    low: "green",
  };

  return (
    <div className="task-card">
      <h3>{task.title}</h3>

      <p>Subject: {task.subject}</p>

      <span
        className="priority-badge"
        style={{
          backgroundColor: priorityColor[task.priority.toLowerCase()],
        }}
      >
        {task.priority} Priority
      </span>

      <p>Status: {task.status}</p>
    </div>
  );
}

export default TaskCard;
