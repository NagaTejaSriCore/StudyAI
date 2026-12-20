
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { useAuth } from "./AuthContext";

import {
  getTasks as fetchTasks,
  createTask as createTaskAPI,
  updateTask as updateTaskAPI,
  deleteTask as deleteTaskAPI,
} from "../services/taskService";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Identify the currently logged-in account.
  const userKey = user?._id || user?.id || user?.email || null;

  // Load tasks whenever the logged-in account changes.
  useEffect(() => {
    let isMounted = true;

    async function loadTasks() {
      if (!userKey) {
        setTasks([]);
        setLoading(false);
        setError(null);
        return;
      }

      setTasks([]);
      setLoading(true);
      setError(null);

      try {
        const result = await fetchTasks();

        if (isMounted) {
          setTasks(result);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load tasks");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadTasks();

    return () => {
      isMounted = false;
    };
  }, [userKey]);

  // Reload tasks from the backend.
  async function refreshTasks() {
    try {
      setLoading(true);
      setError(null);

      const result = await fetchTasks();
      setTasks(result);

      return result;
    } catch (err) {
      setError(err.message || "Failed to load tasks");
      throw err;
    } finally {
      setLoading(false);
    }
  }

  // Create a task in the backend.
  async function addTask(newTask) {
    const createdTask = await createTaskAPI(newTask);

    setTasks((previousTasks) => [
      createdTask,
      ...previousTasks,
    ]);

    return createdTask;
  }

  // Update a task in the backend.
  async function updateTask(updatedTask) {
    const taskId = updatedTask._id || updatedTask.id;

    const savedTask = await updateTaskAPI(
      taskId,
      updatedTask
    );

    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        String(task.id) === String(taskId)
          ? savedTask
          : task
      )
    );

    return savedTask;
  }

  // Delete a task from the backend.
  async function deleteTask(taskId) {
    await deleteTaskAPI(taskId);

    setTasks((previousTasks) =>
      previousTasks.filter(
        (task) => String(task.id) !== String(taskId)
      )
    );
  }

  const filteredTasks = tasks.filter((task) => {
    return (
      filter === "All" ||
      task.status === filter.toLowerCase()
    );
  });

  return (
    <TaskContext.Provider
      value={{
        tasks,
        filteredTasks,
        addTask,
        updateTask,
        deleteTask,
        filter,
        setFilter,
        loading,
        error,
        refreshTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}
