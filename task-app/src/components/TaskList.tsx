import React from "react";

// ✅ Enum for Task Status
enum Status {
  Pending = "Pending",
  InProgress = "In Progress",
  Completed = "Completed",
}

// ✅ Interface for Task Props
interface Task {
  id: number;
  title: string;
  description?: string; // optional
  isImportant: boolean;
  status: Status;
}

// ✅ Props interface for component
interface TaskListProps {
  tasks: Task[];
}

// ✅ Functional Component with Props
const TaskList: React.FC<TaskListProps> = ({ tasks }) => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>📋 Task Manager</h2>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginBottom: "15px" }}>
            <h3>
              {task.title}{" "}
              {task.isImportant && <span style={{ color: "red" }}>🔥</span>}
            </h3>
            {task.description && <p>{task.description}</p>}
            <p>
              <b>Status:</b> {task.status}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
