import type { Task, TaskFilters } from "../types";

// Function to filter tasks based on status, priority, and search text
export const filterTasks = (tasks: Task[], filters: TaskFilters) => {
  return tasks.filter((task) => {
    // Check if status matches filter
    const statusMatch =
      !filters.status || filters.status === "all" || task.status === filters.status;

      // Check if priority matches filter
    const priorityMatch =
      !filters.priority ||
      filters.priority === "all" ||
      task.priority === filters.priority;

      // Check if search text matches title or description
    const searchMatch =
      !filters.searchText ||
      task.title.toLowerCase().includes(filters.searchText.toLowerCase()) ||
      task.description.toLowerCase().includes(filters.searchText.toLowerCase());

      // Include task only if all conditions match
    return statusMatch && priorityMatch && searchMatch;
  });
};

// Function to sort tasks by priority or due date
export const sortTasks = (tasks: Task[], sortBy?: string) => {
  if (!sortBy || sortBy === "none") return tasks;

  // Map priority to numeric value for comparison
  const priorityOrder = { low: 1, medium: 2, high: 3 };

  return [...tasks].sort((a, b) => {
    if (sortBy === "priority") {
      // Higher priority first
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }

    if (sortBy === "dueDate") {
      // Earlier due date first
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    }

    return 0;
  });
};