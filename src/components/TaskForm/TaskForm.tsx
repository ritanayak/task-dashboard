import { useState } from "react";
import type { TaskFormProps, TaskFormData } from "../../types";

// Get today's date in YYYY-MM-DD format for default due date
const today = new Date().toISOString().split("T")[0];

export default function TaskForm({ onAdd }: TaskFormProps) {
  // Form state to store title, description, priority, due date
  const [form, setForm] = useState<TaskFormData>({
    title: "",
    description: "",
    priority: "low",
    dueDate: today,
  });

  // Error message state
  const [error, setError] = useState("");

  // Handle input, textarea, and select changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Simple validation: title is required
    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }

    // Clear error and call parent onAdd function
    setError("");
    onAdd(form);

    // Reset form to default values
    setForm({
      title: "",
      description: "",
      priority: "low",
      dueDate: today,
    });
  };

   // Reusable style for inputs and textarea
const inputStyle: React.CSSProperties = {
  width: "100%",
  height: "36px",
  padding: "8px",
  marginBottom: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
  resize: "none",
};
  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input
  name="title"
  placeholder="Title"
  value={form.title}
  onChange={handleChange}
  style={inputStyle}
/>

{/* Description textarea */}
<textarea
  name="description"
  placeholder="Description"
  value={form.description}
  onChange={handleChange}
  style={inputStyle}
  rows={1}
/>

   {/* Priority select */}
      <select name="priority" value={form.priority} onChange={handleChange}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      {/* Due date input */}
      <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
      {/* Show error message */}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button type="submit">Add Task</button>
    </form>
  );
}