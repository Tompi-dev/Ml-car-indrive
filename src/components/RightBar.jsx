import React from "react";

export default function Rightbar({ tasks }) {
  const completed = tasks.filter(t => t.completed).length;
  const total = tasks.length;

  return (
    <div className="rightbar">
      <h3>Статистика</h3>
      <p>Всего задач: {total}</p>
      <p>Выполнено: {completed}</p>
      <p>Активные: {total - completed}</p>
    </div>
  );
}
