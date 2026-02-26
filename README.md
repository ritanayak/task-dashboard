# Task Dashboard

A simple **Task Manager Dashboard** built with **React + TypeScript**, featuring task management, filtering, sorting, drag-and-drop reordering, and dark/light mode.



## Features

- Add, edit, and delete tasks
- Task status management: `pending`, `in-progress`, `completed`
- Task priority: `low`, `medium`, `high`
- Search tasks by title or description
- Filter tasks by status and priority
- Sort tasks by priority or due date
- Drag-and-drop task reordering
- Dark/Light theme toggle
- Persistent storage with `localStorage`
- Responsive layout and smooth transitions

---

# Project Structure

task-dashboard/

    ├── src/
    
    │   ├── components/
    
    │   │   ├── TaskList/
    
    │   │   │   ├── TaskList.tsx
    
    │   │   │   └── TaskItem.tsx
    
    │   │   ├── TaskForm/
    
    │   │   │   └── TaskForm.tsx
    
    │   │   ├── TaskFilter/
    
    │   │   │   └── TaskFilter.tsx
    
    │   │   └── Dashboard/
    
    │   │       └── Dashboard.tsx
    
    │   ├── types/
    
    │   │   └── index.ts
    
    │   ├── utils/
    
    │   │   └── taskUtils.ts
    
    │   ├── App.tsx
    
    ├── main.tsx
    
    └── package.json

    

# Setup Instructions

1. Clone the repository:
   
   git clone <repository-url>
   
   cd task-dashboard

3. Install dependencies:

     npm create vite@latest

      cd task-dashboard

 4. Run the project:

      npm run dev

# Component Documentation

  * Dashboard

    * Location: src/components/Dashboard/Dashboard.tsx
  
    * Props: None

    * Description:

       Main container that manages the application state, theme, and communication between components.

    * Key Functions:
   
      - handleAdd → Adds a new task

      - handleStatusChange → Updates task status

      - handleDelete → Deletes a task

      - handleReorder → Reorders tasks after drag-and-drop

      - setTheme → Toggles dark/light theme

  * TaskForm

    * Location: src/components/TaskForm/TaskForm.tsx

    * Props:

    interface TaskFormProps {
    onAdd: (data: TaskFormData) => void;
}

 * Description:

    Controlled form for creating new tasks. Validates title and updates parent state via onAdd.

 * Form Fields:

    - title (required)

   -  description

   - priority (low | medium | high)

   - dueDate (default today)

  * TaskFilter

     * Location: src/components/TaskFilter/TaskFilter.tsx

     * Props:

    interface TaskFilterProps {
  filters: TaskFilters;
  onFilterChange: (filters: TaskFilters) => void;
}

   * Description:

       Provides search, filter, and sort controls. Updates parent Dashboard state via onFilterChange.

  * Filter Options:

      - Search by title/description

      - Status: all, pending, in-progress, completed

      - Priority: all, low, medium, high

      - Sort by: none, priority, dueDate

  * TaskList

       * Location: src/components/TaskList/TaskList.tsx

       * Props:
      
           interface TaskListProps {
  tasks: Task[];
  onStatusChange: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
  onReorder: (tasks: Task[]) => void;
  theme: "light" | "dark";
}

   * Description:

      Renders all tasks with drag-and-drop support and calls parent functions for status change, deletion, and reorder.

  * TaskItem

      * Location: src/components/TaskList/TaskItem.tsx

     * Props:

     interface TaskItemProps {
  task: Task;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
  theme: "light" | "dark";
}

  * Description:

       Individual task card with dynamic styling based on status and priority. Allows status updates and deletion.

 * Utility Functions

    * Location: src/utils/taskUtils.ts

    * Functions:

       - filterTasks(tasks, filters) → Returns tasks matching search, status, and priority

        - sortTasks(tasks, sortBy) → Sorts tasks by priority or due date

    * Types

       * Location: src/types/index.ts

       * Key Interfaces:

            - Task, TaskStatus, TaskPriority

            - TaskFilters, TaskFormData

            - Component props interfaces (TaskFormProps, TaskFilterProps, TaskListProps, TaskItemProps)


# Notes

  * Tasks are persisted in localStorage.

  * Drag-and-drop implemented using @hello-pangea/dnd.

  * Theme toggling affects task card background and text color.

  * Form validation ensures no empty task titles are submitted.
