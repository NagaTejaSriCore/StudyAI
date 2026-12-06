
import { apiClient } from "./api.js";

// Get all tasks
export async function getTasks() {
    return await apiClient("/tasks");
}

// Create a new task
export async function createTask(data) {
    return await apiClient("/tasks", {
        method: "POST",
        body: data
    });
}

// Update an existing task
export async function updateTask(id, data) {
    return await apiClient(`/tasks/${id}`, {
        method: "PATCH",
        body: data
    });
}

// Delete a task
export async function deleteTask(id) {
    return await apiClient(`/tasks/${id}`, {
        method: "DELETE"
    });
}

import {
    getTasks,
    createTask,
    updateTask,
    deleteTask
} from "./services/taskService.js";