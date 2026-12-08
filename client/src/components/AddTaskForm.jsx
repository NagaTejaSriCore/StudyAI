
import { useState } from "react";

function AddTaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("Medium");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !subject.trim()) {
      alert("Please fill in all fields");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title,
      subject: subject,
      priority: priority,
      status: "Pending",
    };

    onAddTask(newTask);

    setTitle("");
    setSubject("");
    setPriority("Medium");
  }

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <h2>Add New Task</h2>

      <input
        type="text"
        placeholder="Enter task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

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
