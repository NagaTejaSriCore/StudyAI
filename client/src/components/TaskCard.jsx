
import { useState, memo } from "react";
import { Link } from "react-router-dom";
import EditTaskForm from "./EditTaskForm";

function TaskCard({ task, onUpdateTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [savingStatus, setSavingStatus] = useState(false);
  const [error, setError] = useState("");

  const priorityColor = {
    high: "red",
    medium: "orange",
    low: "green",
  };

  if (isEditing) {
    return (
      <EditTaskForm
        task={task}
        onUpdateTask={async (updatedTask) => {
          await onUpdateTask(updatedTask);
          setIsEditing(false);
        }}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  async function handleStatusChange(e) {
    const newStatus = e.target.value;

    setSavingStatus(true);
    setError("");

    try {
      await onUpdateTask({
        ...task,
        status: newStatus,
      });
    } catch (err) {
      setError(err.message || "Unable to update status");
    } finally {
      setSavingStatus(false);
    }
  }

  return (
    <div className="task-card">
      <h3>{task.title}</h3>

      <p>
        Subject:{" "}
        {typeof task.subject === "object"
          ? task.subject?.name
          : task.subject}
      </p>

      <span
        className="priority-badge"
        style={{
          backgroundColor:
            priorityColor[task.priority] || "gray",
        }}
      >
        {task.priority} Priority
      </span>

      <p>Status: {task.status}</p>

      <select
        value={task.status}
        onChange={handleStatusChange}
        disabled={savingStatus}
      >
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <button onClick={() => setIsEditing(true)}>
        Edit Task
      </button>

      <Link to={`/tasks/${task.id || task._id}`}>
        View Details
      </Link>

      {error && (
        <p className="error-message">{error}</p>
      )}
    </div>
  );
}

export default memo(TaskCard);
