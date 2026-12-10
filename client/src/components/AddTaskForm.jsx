
import { useState } from "react";

function AddTaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [errors, setErrors] = useState({});

  function validateForm() {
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

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      subject: subject.trim(),
      priority: priority,
      status: "Pending",
    };

    onAddTask(newTask);

    setTitle("");
    setSubject("");
    setPriority("Medium");
    setErrors({});
  }

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <h2>Add New Task</h2>

      <div>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          maxLength={101}
          onChange={(e) => {
            setTitle(e.target.value);
            setErrors((prev) => ({
              ...prev,
              title: "",
            }));
          }}
        />

        {errors.title && (
          <p className="error-message">{errors.title}</p>
        )}
      </div>

      <div>
        <input
          type="text"
          placeholder="Enter subject"
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            setErrors((prev) => ({
              ...prev,
              subject: "",
            }));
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

      <button type="submit">Add Task</button>
    </form>
  );
}

export default AddTaskForm;
