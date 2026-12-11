
import { useState, memo } from "react";
import { Link } from "react-router-dom";
import EditTaskForm from "./EditTaskForm";

function TaskCard({ task, onUpdateTask }) {
  const [isEditing, setIsEditing] = useState(false);

  const priorityColor = {
    High: "red",
    Medium: "orange",
    Low: "green",
  };

  if (isEditing) {
    return (
      <EditTaskForm
        task={task}
        onUpdateTask={(updatedTask) => {
          onUpdateTask(updatedTask);
          setIsEditing(false);
        }}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className="task-card">
      <h3>{task.title}</h3>

      <p>Subject: {task.subject}</p>

      <span
        className="priority-badge"
        style={{
          backgroundColor: priorityColor[task.priority],
        }}
      >
        {task.priority} Priority
      </span>

      <p>Status: {task.status}</p>

      <select
        value={task.status}
        onChange={(e) =>
          onUpdateTask({
            ...task,
            status: e.target.value,
          })
        }
      >
        <option value="Pending">Pending</option>
        <option value="In-Progress">In-Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <button onClick={() => setIsEditing(true)}>
        Edit Task
      </button>

      <Link to={`/tasks/${task.id}`}>
        View Details
      </Link>
    </div>
  );
}

export default memo(TaskCard);
