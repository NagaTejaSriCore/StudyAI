
import { Link, useParams } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

function TaskDetail() {
  const { id } = useParams();

  const { tasks, loading, error, refreshTasks } = useTasks();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="task-detail-page">
        <ErrorMessage
          message={error}
          onRetry={refreshTasks}
        />
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    );
  }

  const task = tasks.find(
    (item) => String(item.id || item._id) === id
  );

  if (!task) {
    return (
      <div className="task-detail-page">
        <h2>Task Not Found</h2>
        <p>This task does not exist or you do not have access to it.</p>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    );
  }

  const subjectName =
    typeof task.subject === "object"
      ? task.subject?.name
      : task.subject;

  return (
    <div className="task-detail-page">
      <h1>Task Details</h1>

      <h2>{task.title}</h2>

      <p>Subject: {subjectName || "Not specified"}</p>
      <p>Priority: {task.priority}</p>
      <p>Status: {task.status}</p>

      {task.dueDate && (
        <p>
          Due Date:{" "}
          {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}

      <Link to="/dashboard">
        Back to Dashboard
      </Link>
    </div>
  );
}

export default TaskDetail;
