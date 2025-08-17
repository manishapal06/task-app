import React from "react";
import TaskList from "./components/TaskList";

// ✅ Define Array of Tasks (using Type + Enum)
const tasks = [
  {
    id: 1,
    title: "Learn TypeScript",
    description: "Understand data types, enums, and interfaces",
    isImportant: true,
    status: "Pending",
  },
  {
    id: 2,
    title: "Build React App",
    description: "Use TypeScript with React components",
    isImportant: false,
    status: "In Progress",
  },
  {
    id: 3,
    title: "Submit Assignment",
    isImportant: true,
    status: "Completed",
  },
] as const;

const App: React.FC = () => {
  return (
    <div>
      <h1>🚀 React + TypeScript Task Manager</h1>
      <TaskList tasks={tasks} />
    </div>
  );
};

export default App;
