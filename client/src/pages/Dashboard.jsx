
import { useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useTasks } from "../context/TaskContext";

import AddTaskForm from "../components/AddTaskForm";
import TaskList from "../components/TaskList";
import SearchBar from "../components/SearchBar";
import FilterTabs from "../components/FilterTabs";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import StatsBar from "../components/StatsBar";

function Dashboard() {
  const { user, logout } = useAuth();

  const {
    tasks,
    addTask,
    updateTask,
    filter,
    setFilter,
    loading,
    error,
    refreshTasks,
  } = useTasks();

  const [searchQuery, setSearchQuery] = useState("");

  async function handleAddTask(newTask) {
    await addTask(newTask);
  }

  async function handleUpdateTask(updatedTask) {
    await updateTask(updatedTask);
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "All" ||
      task.status === filter.toLowerCase();

    const subjectName =
      typeof task.subject === "object"
        ? task.subject?.name || ""
        : task.subject || "";

    const matchesSearch =
      (task.title || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      subjectName
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="dashboard-page">
      <h1>StudyAI Dashboard</h1>

      <h2>Welcome, {user?.name}!</h2>

      <button onClick={logout}>Logout</button>

      <Link to="/">Home</Link>

      <StatsBar tasks={tasks} />

      <AddTaskForm onAddTask={handleAddTask} />

      <SearchBar onSearch={setSearchQuery} />

      <FilterTabs
        activeFilter={filter}
        onFilterChange={setFilter}
      />

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorMessage
          message={error}
          onRetry={refreshTasks}
        />
      ) : tasks.length === 0 ? (
        <EmptyState />
      ) : filteredTasks.length === 0 ? (
        <p>No matching tasks found.</p>
      ) : (
        <TaskList
          tasks={filteredTasks}
          onUpdateTask={handleUpdateTask}
        />
      )}
    </div>
  );
}

export default Dashboard;
