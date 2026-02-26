import { useState, useEffect } from "react";
import TaskForm from "../TaskForm/TaskForm";
import TaskFilter from "../TaskFilter/TaskFilter";
import { TaskList } from "../TaskList/TaskList";
import type { Task, TaskStatus, TaskFilters } from "../../types";
import { filterTasks, sortTasks } from "../../utils/taskUtils";

// Function to create a unique id for each task
const generateId = () =>
  Date.now().toString() + Math.random().toString(36).substring(2, 9);

export function Dashboard() {
  // Store all tasks (load from localStorage if available)
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

   // Store filter options (search, sort, status, etc.)
  const [filters, setFilters] = useState<TaskFilters>({});
  //Store current theme (light or dark)
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task
  const handleAdd = (data: any) => {
    const newTask: Task = {
      ...data,
      id: generateId(),
      status: "pending",
    };
    setTasks((prev) => [...prev, newTask]);
  };

  // Change task status
  const handleStatusChange = (id: string, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    );
  };

  // Delete a task
  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Update tasks after drag-and-drop reorder
  const handleReorder = (reordered: Task[]) => {
    setTasks(reordered);
  };

  // Apply filters and sorting before showing tasks
  const visibleTasks = sortTasks(filterTasks(tasks, filters), filters.sortBy);

  // Calculate task statistics
  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === "completed").length,
  };

  return (
    <div
      style={{
        background: theme === "light" ? "#fff" : "#1a1a1a",
        color: theme === "light" ? "#000" : "#fff",
        padding: 20,
        minHeight: "100vh",
        transition: "0.3s",
      }}
    >
      {/* Button to switch theme */}
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>

      <h2>Dashboard</h2>
      {/* Show task summary */}
      <p>Total: {stats.total} | Completed: {stats.completed}</p>

     {/* Form to add tasks */}
      <TaskForm onAdd={handleAdd} />

      {/* Filter and search options */}
      <TaskFilter filters={filters} onFilterChange={setFilters} />
      
      {/* Task list display */}
      <TaskList
        tasks={visibleTasks}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
        onReorder={handleReorder}
        theme={theme}
      />
    </div>
  );
}