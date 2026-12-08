
import { useState } from "react";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import AddTaskForm from "./components/AddTaskForm";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  function addTask(newTask) {
    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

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

        <TaskList tasks={tasks} />
      </main>
    </div>
  );
}

export default App;
