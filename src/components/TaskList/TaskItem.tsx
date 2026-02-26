import React from "react";
import type { TaskItemProps } from "../../types";

export const TaskItem: React.FC<TaskItemProps> = ({ task, onStatusChange, onDelete, theme }) => {
  // Set background color based on task status and theme
  const statusStyles: Record<string, React.CSSProperties> = {
    pending: { backgroundColor: theme === "dark" ? "#5a5a00" : "#fff3cd" },
    "in-progress": { backgroundColor: theme === "dark" ? "#004d5a" : "#d1ecf1" },
    completed: { backgroundColor: theme === "dark" ? "#004d2f" : "#d4edda" },
  };

  // Color for priority text
  const priorityColor: Record<string, string> = { low: "green", medium: "orange", high: "red" };

  return (
    // Main container for a task
    <div style={{ ...statusStyles[task.status], border: "1px solid black", borderRadius: 8, padding: 15, marginBottom: 10, transition: "all 0.3s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div>
          <h4>{task.title}</h4>
          <p>{task.description}</p>
        </div>
        {/* Right side: status dropdown and delete button */}
        <div>
          <select value={task.status} onChange={e => onStatusChange(task.id, e.target.value as any)}>
            <option value="pending">Pending</option>
            <option value="in-progress">In-progress</option>
            <option value="completed">Completed</option>
          </select>
          <button onClick={() => onDelete(task.id)} style={{ marginLeft: 10 }}>Delete</button>
        </div>
      </div>
      {/* Bottom row: priority and due date */}
      <div style={{ marginTop: 8, fontSize: 14 }}>
        <span style={{ color: priorityColor[task.priority], fontWeight: "bold" }}>Priority: {task.priority}</span>
        <span style={{ marginLeft: 20 }}>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
      </div>
    </div>
  );
};