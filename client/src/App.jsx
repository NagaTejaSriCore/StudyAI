
import { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import AddTaskForm from "./components/AddTaskForm";
import SearchBar from "./components/SearchBar";
import FilterTabs from "./components/FilterTabs";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  // Load tasks from localStorage when the app first mounts
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");

      if (savedTasks) {
        const parsedTasks = JSON.parse(savedTasks);

        if (Array.isArray(parsedTasks)) {
          setTasks(parsedTasks);
        }
      }
    } catch (error) {
      console.error("Error loading tasks:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save tasks whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  function addTask(newTask) {
    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  function updateTask(updatedTask) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
  }

  const handleSearch = useCallback((term) => {
    setSearchQuery(term);
  }, []);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.subject.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      activeFilter === "All" || task.status === activeFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app">
      <Header />

      <main className="container">
        <section className="welcome-section">
          <h2>Welcome to StudyAI</h2>
          <p>Manage your study tasks and stay productive!</p>
          <p>Total Tasks: {tasks.length}</p>
        </section>

        <AddTaskForm onAddTask={addTask} />

        <SearchBar onSearch={handleSearch} />

        <FilterTabs
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        <TaskList
  tasks={filteredTasks}
  onUpdateTask={updateTask}
/>
      </main>
    </div>
  );
}

export default App;
