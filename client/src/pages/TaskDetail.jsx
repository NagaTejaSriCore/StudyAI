
import { Link, useParams } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

function TaskDetail() {
  const { id } = useParams();
  const { tasks } = useTasks();

  const task = tasks.find(
    (item) => String(item.id) === id
  );

  if (!task) {
    return (
      <div className="task-detail-page">
        <h2>Task Not Found</h2>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="task-detail-page">
      <h1>Task Details</h1>

      <h2>{task.title}</h2>

      <p>Subject: {task.subject}</p>
      <p>Priority: {task.priority}</p>
      <p>Status: {task.status}</p>

      <Link to="/dashboard">
        Back to Dashboard
      </Link>
    </div>
  );
}

export default TaskDetail;
