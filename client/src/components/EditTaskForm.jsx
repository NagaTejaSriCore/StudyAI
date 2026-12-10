
import { useState } from "react";

function EditTaskForm({ task, onUpdateTask, onCancel }) {
  const [title, setTitle] = useState(task.title);
  const [subject, setSubject] = useState(task.subject);
  const [priority, setPriority] = useState(task.priority);
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Title is required";
    } else if (title.trim().length > 100) {
      newErrors.title = "Title cannot exceed 100 characters";
    }

    if (!subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const updatedTask = {
      ...task,
      title: title.trim(),
      subject: subject.trim(),
      priority: priority,
    };

    onUpdateTask(updatedTask);
  }

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <h2>Edit Task</h2>

      <div>
        <input
          type="text"
          value={title}
          maxLength={101}
          onChange={(e) => {
            setTitle(e.target.value);
            setErrors((prev) => ({ ...prev, title: "" }));
          }}
        />

        {errors.title && (
          <p className="error-message">{errors.title}</p>
        )}
      </div>

      <div>
        <input
          type="text"
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            setErrors((prev) => ({ ...prev, subject: "" }));
          }}
        />

        {errors.subject && (
          <p className="error-message">{errors.subject}</p>
        )}
      </div>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <button type="submit">Save Changes</button>

      <button type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}

export default EditTaskForm;
