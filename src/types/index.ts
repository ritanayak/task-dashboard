export type TaskStatus = "pending" | "in-progress" | "completed";
export type TaskPriority = "low" | "medium" | "high";

// Main task object
export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
}

// Filters applied to task list
export interface TaskFilters {
  status?: TaskStatus | "all";
  priority?: TaskPriority | "all";
  searchText?: string;
  sortBy?: "priority" | "dueDate" | "none";
}

// Data submitted from task form
export interface TaskFormData {
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string;
}

// Props for TaskForm component
export interface TaskFormProps {
  onAdd: (data: TaskFormData) => void;
}

// Task Filter Component Props
export interface TaskFilterProps {
  filters: TaskFilters;
  onFilterChange: (filters: TaskFilters) => void;
}

// Task List Component Props
export interface TaskListProps {
  tasks: Task[];
  onStatusChange: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
  onReorder: (tasks: Task[]) => void;
  theme: "light" | "dark";
}

// Task Item Component Props
export interface TaskItemProps {
  task: Task;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
  theme: "light" | "dark";
}