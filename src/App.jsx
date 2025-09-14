import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import Rightbar from "./components/RightBar";
import Choose from "./components/Choose";
import "./index.css";

export default function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (text, priority = "low") => {
    if (!text.trim()) return;
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      priority,
      createdAt: new Date()
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div style={{ display: "flex", width: "100%" }}>
      <Sidebar />
      <div className="main">
        <Header />
        <TaskInput addTask={addTask} />
        <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />
        <Choose />
      </div>
      <Rightbar tasks={tasks} />
      
    </div>
  );
}
