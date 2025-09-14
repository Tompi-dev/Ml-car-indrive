import React from "react";

export default function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className={`task ${task.completed ? "completed" : ""}`}>
      <div>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />
        <span
          style={{ marginLeft: "8px" }}
          className={`priority-${task.priority}`}
        >
          {task.text}
        </span>
      </div>
      <button onClick={() => deleteTask(task.id)}>🗑</button>
    </div>
  );
}
