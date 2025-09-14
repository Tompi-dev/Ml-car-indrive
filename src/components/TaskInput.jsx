import React, { useState } from "react";

export default function TaskInput({ addTask }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim()) {
      addTask(text);
      setText("");
    }
  };

  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Новая задача..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Добавить</button>
    </div>
  );
}
