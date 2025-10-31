import { useState, useEffect } from "react";
import './App.css'

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [theme, setTheme] = useState("light");
  const [newTask, setNewTask] = useState("");

  // Create floating particles once
  useEffect(() => {
    const particlesContainer = document.createElement("div");
    particlesContainer.className = "particles";
    document.body.appendChild(particlesContainer);

    for (let i = 0; i < 15; i++) {
      const particle = document.createElement("div");
      particle.className = "particle";
      particle.style.width = Math.random() * 60 + 20 + "px";
      particle.style.height = particle.style.width;
      particle.style.left = Math.random() * 100 + "%";
      particle.style.top = Math.random() * 100 + "%";
      particle.style.animationDelay = Math.random() * 20 + "s";
      particle.style.animationDuration = Math.random() * 20 + 20 + "s";
      particlesContainer.appendChild(particle);
    }
  }, []);

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: newTask.trim(), completed: false },
    ]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <div className="centered-header">
          <div className="header-content">
            <h1>✨ Task Master</h1>
            <p>Organize your day with style</p>
            <button className="theme-toggle" onClick={toggleTheme}>
              🌓 Toggle Theme
            </button>
          </div>
        </div>

        <div className="task-form">
          <div className="input-group">
            <input
              type="text"
              className="task-input"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addTask()}
              placeholder="What needs to be done?"
            />
            <button className="add-button" onClick={addTask}>
              + Add Task
            </button>
          </div>
        </div>

        <div className="stats">
          <div className="stat-item">📝 Total: {total}</div>
          <div className="stat-item">✅ Done: {completed}</div>
          <div className="stat-item">⏳ Pending: {pending}</div>
        </div>

        <div className="tasks-container">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <h3>No tasks yet!</h3>
              <p>Add your first task to get started</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`task-item ${task.completed ? "completed" : ""}`}
              >
                <div className="task-left">
                  <div
                    className={`checkbox ${task.completed ? "checked" : ""}`}
                    onClick={() => toggleTask(task.id)}
                  >
                    {task.completed ? "✓" : ""}
                  </div>
                  <div className="task-text">{task.text}</div>
                </div>
                <button
                  className="delete-button"
                  onClick={() => deleteTask(task.id)}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
