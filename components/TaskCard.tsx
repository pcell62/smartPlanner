"use client";

import { Clock, Calendar, AlertCircle, CheckCircle2, Circle } from "lucide-react";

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

interface TaskCardProps {
  task: Task;
  index: number;
  onStatusChange?: (taskId: string, status: string) => void;
}

const priorityColors = {
  low: "bg-green-100 text-green-700 border-green-200",
  medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
  high: "bg-red-100 text-red-700 border-red-200",
};

const statusIcons = {
  pending: Circle,
  "in-progress": AlertCircle,
  completed: CheckCircle2,
};

export default function TaskCard({ task, index, onStatusChange }: TaskCardProps) {
  const StatusIcon = task.status ? statusIcons[task.status as keyof typeof statusIcons] : Circle;

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-all animate-slide-up">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-1">
          <div className="mt-1 flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center font-bold text-sm">
              {index + 1}
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {task.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {task.description}
            </p>
          </div>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold border ${
            priorityColors[task.priority]
          }`}
        >
          {task.priority.toUpperCase()}
        </span>
      </div>

      <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="w-4 h-4 text-blue-500" />
          <span>{task.estimatedDuration}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4 text-purple-500" />
          <span>{task.deadline}</span>
        </div>
        {task.status && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <StatusIcon className="w-4 h-4 text-green-500" />
            <span className="capitalize">{task.status.replace("-", " ")}</span>
          </div>
        )}
      </div>

      {task.dependencies && task.dependencies.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-500 mb-2">Dependencies:</p>
          <div className="flex flex-wrap gap-2">
            {task.dependencies.map((dep, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
              >
                Task {dep}
              </span>
            ))}
          </div>
        </div>
      )}

      {task.id && onStatusChange && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <select
            value={task.status || "pending"}
            onChange={(e) => onStatusChange(task.id!, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      )}
    </div>
  );
}

