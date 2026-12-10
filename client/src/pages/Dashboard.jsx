
import { useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useTasks } from "../context/TaskContext";

import AddTaskForm from "../components/AddTaskForm";
import TaskList from "../components/TaskList";
import SearchBar from "../components/SearchBar";
import FilterTabs from "../components/FilterTabs";

function Dashboard() {
  const { user, logout } = useAuth();

  const {
    tasks,
    filteredTasks,
    addTask,
    updateTask,
    filter,
    setFilter,
  } = useTasks();

  const [searchQuery, setSearchQuery] = useState("");

  const searchedTasks = filteredTasks.filter((task) =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard-page">
      <h1>StudyAI Dashboard</h1>

      <h2>Welcome, {user?.name}!</h2>

      <button onClick={logout}>Logout</button>

      <p>Total Tasks: {tasks.length}</p>

      <AddTaskForm onAddTask={addTask} />

      <SearchBar onSearch={setSearchQuery} />

      <FilterTabs
        activeFilter={filter}
        onFilterChange={setFilter}
      />

      <TaskList
        tasks={searchedTasks}
        onUpdateTask={updateTask}
      />
    </div>
  );
}

export default Dashboard;
