import { DragDropContext, Droppable, Draggable, type DropResult } from "@hello-pangea/dnd";
import type { TaskListProps } from "../../types";
import { TaskItem } from "./TaskItem";

// Component to display a list of tasks with drag-and-drop support
export function TaskList({ tasks, onStatusChange, onDelete, onReorder, theme }: TaskListProps) {
  // Handle drag end event to reorder tasks
  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    // Copy tasks array and reorder items
    const reordered = Array.from(tasks);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);

    // Pass reordered tasks back to parent
    onReorder(reordered);
  };

  // Show message if no tasks
  if (!tasks.length) return <p>No tasks found.</p>;

  return (
    // Drag and drop context wrapper
    <DragDropContext onDragEnd={handleDragEnd}>
      {/* Droppable area */}
      <Droppable droppableId="tasks">
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps}>
            {/* Map over tasks and make each draggable */}
            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    {/* Render individual task */}
                    <TaskItem
                      task={task}
                      onStatusChange={onStatusChange}
                      onDelete={onDelete}
                      theme={theme}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}