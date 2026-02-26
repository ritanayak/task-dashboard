import type { TaskFilterProps } from "../../types";

// Component used to filter, search, and sort tasks
export default function TaskFilter({ filters, onFilterChange }: TaskFilterProps) {
  return (
    // Container for all filter controls
    <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
      {/* Search input */}
      <input
        placeholder="Search..."
        value={filters.searchText || ""}
        // Update search text when user types
        onChange={(e) =>
          onFilterChange({ ...filters, searchText: e.target.value })
        }
      />

   {/* Filter by status */}
      <select
        value={filters.status || "all"}
        onChange={(e) =>
          onFilterChange({ ...filters, status: e.target.value as any })
        }
      >
        <option value="all">All Status</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

     {/* Filter by priority */}
      <select
        value={filters.priority || "all"}
        onChange={(e) =>
          onFilterChange({ ...filters, priority: e.target.value as any })
        }
      >
        <option value="all">All Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

    {/* Sort options */}
      <select
        value={filters.sortBy || "none"}
        onChange={(e) =>
          onFilterChange({ ...filters, sortBy: e.target.value as any })
        }
      >
        <option value="none">No Sort</option>
        <option value="priority">Sort by Priority</option>
        <option value="dueDate">Sort by Due Date</option>
      </select>
    </div>
  );
}