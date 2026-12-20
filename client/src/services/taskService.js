
import { apiClient } from "./api";

// Convert backend task data into a consistent frontend format.
function normalizeTask(task) {
  const subject = task.subject;

  return {
    ...task,
    id: task._id || task.id,
    _id: task._id || task.id,
    subjectId:
      typeof subject === "object" && subject !== null
        ? subject._id
        : subject,
    subject:
      typeof subject === "object" && subject !== null
        ? subject.name
        : subject,
    status: (task.status || "pending").toLowerCase(),
    priority: (task.priority || "medium").toLowerCase(),
  };
}

// Get all tasks belonging to the logged-in user.
export async function getTasks() {
  const response = await apiClient("/tasks");

  return (response.data || []).map(normalizeTask);
}

// Create a task in MongoDB.
export async function createTask(data) {
  const response = await apiClient("/tasks", {
    method: "POST",
    body: {
      title: data.title,
      subject: data.subjectId || data.subject,
      priority: (data.priority || "medium").toLowerCase(),
      status: (data.status || "pending").toLowerCase(),
      dueDate: data.dueDate || null,
    },
  });

  return normalizeTask(response.data);
}

// Update a task in MongoDB.
export async function updateTask(id, data) {
  const updates = {};

  if (data.title !== undefined) {
    updates.title = data.title;
  }

  if (data.subjectId !== undefined || data.subject !== undefined) {
    updates.subject = data.subjectId || data.subject;
  }

  if (data.status !== undefined) {
    updates.status = data.status.toLowerCase();
  }

  if (data.priority !== undefined) {
    updates.priority = data.priority.toLowerCase();
  }

  if (data.dueDate !== undefined) {
    updates.dueDate = data.dueDate;
  }

  const response = await apiClient(`/tasks/${id}`, {
    method: "PUT",
    body: updates,
  });

  return normalizeTask(response.data);
}

// Delete a task from MongoDB.
export async function deleteTask(id) {
  return apiClient(`/tasks/${id}`, {
    method: "DELETE",
  });
}
