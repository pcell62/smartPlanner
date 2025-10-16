"use client";

import TaskCard from "./TaskCard";
import { ListTodo, Download, Save } from "lucide-react";

interface Task {
  id?: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  estimatedDuration: string;
  deadline: string;
  dependencies?: string[];
  status?: string;
}

interface TaskPlanProps {
  summary: string;
  tasks: Task[];
  goalTitle?: string;
  onStatusChange?: (taskId: string, status: string) => void;
  onSave?: () => void;
}

export default function TaskPlan({
  summary,
  tasks,
  goalTitle,
  onStatusChange,
  onSave,
}: TaskPlanProps) {
  const exportToPlan = () => {
    const planText = `# Task Plan: ${goalTitle || "Your Goal"}

## Summary
${summary}

## Tasks (${tasks.length})

${tasks
  .map(
    (task, idx) => `
### ${idx + 1}. ${task.title}
**Description:** ${task.description}
**Priority:** ${task.priority}
**Estimated Duration:** ${task.estimatedDuration}
**Deadline:** ${task.deadline}
${task.dependencies && task.dependencies.length > 0 ? `**Dependencies:** ${task.dependencies.join(", ")}` : ""}
`
  )
  .join("\n")}
`;

    const blob = new Blob([planText], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `task-plan-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-green-500 to-teal-600 rounded-xl">
              <ListTodo className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Your Task Plan</h2>
              {goalTitle && (
                <p className="text-sm text-gray-500 mt-1">{goalTitle}</p>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            {onSave && (
              <button
                onClick={onSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 text-sm font-medium"
              >
                <Save className="w-4 h-4" />
                Save Plan
              </button>
            )}
            <button
              onClick={exportToPlan}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2 text-sm font-medium"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
          <h3 className="font-semibold text-gray-800 mb-2">Plan Overview</h3>
          <p className="text-gray-700 leading-relaxed">{summary}</p>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-700">
              Tasks ({tasks.length})
            </h3>
            <div className="flex gap-2 text-xs">
              <span className="px-2 py-1 bg-red-100 text-red-700 rounded">
                {tasks.filter((t) => t.priority === "high").length} High
              </span>
              <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded">
                {tasks.filter((t) => t.priority === "medium").length} Medium
              </span>
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded">
                {tasks.filter((t) => t.priority === "low").length} Low
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {tasks.map((task, index) => (
          <TaskCard
            key={task.id || index}
            task={task}
            index={index}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    </div>
  );
}

