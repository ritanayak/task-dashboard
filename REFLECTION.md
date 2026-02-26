## Reflection Document – Task Dashboard Project

1. Implementation of React and TypeScript Features

   For this project, I leveraged React functional components along with TypeScript for strong typing and better maintainability. Key implementations include:

      * State Management:

            - Used useState to manage tasks, filters, and theme  state.

            - Employed useEffect to persist tasks in localStorage.

     * Component Composition:

           - The app was structured into modular components: Dashboard, TaskForm, TaskFilter, TaskList, and TaskItem.

            - Props interfaces (TaskFormProps, TaskListProps, etc.) were defined in TypeScript to enforce type safety and ensure proper communication between   components.

       * Controlled Components:

            - TaskForm used controlled input fields for form handling, validation, and state updates.

       * Filtering and Sorting:

          - Implemented filterTasks and sortTasks utility functions, allowing the Dashboard component to pass filtered and sorted tasks to TaskList.

       * Enhanced UI:

           - Drag-and-drop task reordering was implemented using @hello-pangea/dnd.

           - Dark/Light theme toggling was implemented with a theme state passed down to all relevant components.

            - Smooth transitions and dynamic styling based on task status and priority were applied.

2. Challenges Encountered and Solutions

       * TypeScript Type Conflicts:

            - Initially, mismatches occurred between string types and union types for filters.

             - Resolved by strictly defining TaskFilters and casting input values to appropriate types.

       * Drag-and-Drop Integration:

            - Managing Draggable and Droppable elements required careful attention to ref forwarding and the provided props.

            - Solved by following library documentation and wrapping each TaskItem correctly.

       * Form Validation and State Reset:

            - Ensuring the form reset correctly after submission while maintaining default values for priority and dueDate required careful state handling.

      * Dynamic Styling with Theme:

           - Needed to ensure colors adapt correctly for dark and light modes without breaking readability.

           - Solved by defining reusable style objects based on the theme state.

3. Approach to Component Composition and State Management

      * Dashboard as the Central Controller:

           - The Dashboard component acts as the parent, managing all tasks, filters, and theme states.

           - All child components communicate with the parent through callback props (onAdd, onDelete, onStatusChange, onFilterChange, onReorder).

     * TaskForm and TaskFilter:

           - Both are self-contained components responsible for gathering input.

           - Changes are propagated up via props, allowing the Dashboard to update the global state.

    * TaskList and TaskItem:

           - TaskList handles rendering and drag-and-drop logic.

           - TaskItem focuses solely on displaying a single task and handling its local actions like status updates and deletion.

    * State Flow:

          - Single Source of Truth: Task data lives only in Dashboard.

         - Child components receive data and callbacks via props, ensuring predictable updates and easy debugging.
