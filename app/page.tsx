"use client";

import { useState } from "react";
import GoalInput from "@/components/GoalInput";
import TaskPlan from "@/components/TaskPlan";
import { Lightbulb, History } from "lucide-react";
import Link from "next/link";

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

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [taskPlan, setTaskPlan] = useState<{
    summary: string;
    tasks: Task[];
    goalId?: string;
    goalTitle?: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (goal: string, deadline: string) => {
    setIsLoading(true);
    setError(null);
    setTaskPlan(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          goal,
          deadline,
          saveToDatabase: true,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate task plan");
      }

      setTaskPlan({
        summary: data.summary,
        tasks: data.tasks,
        goalId: data.goalId,
        goalTitle: goal,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (taskId: string, status: string) => {
    try {
      const response = await fetch("/api/tasks", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ taskId, status }),
      });

      if (response.ok) {
        // Update local state
        setTaskPlan((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            tasks: prev.tasks.map((task) =>
              task.id === taskId ? { ...task, status } : task
            ),
          };
        });
      }
    } catch (err) {
      console.error("Failed to update task status:", err);
    }
  };

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-4 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-lg">
              <Lightbulb className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Smart Task Planner
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transform your goals into actionable tasks with AI-powered planning
          </p>
          <div className="mt-6">
            <Link
              href="/saved"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-all font-medium shadow-sm"
            >
              <History className="w-5 h-5" />
              View Saved Plans
            </Link>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-4xl mx-auto mb-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <div className="flex-shrink-0">
                <svg
                  className="w-5 h-5 text-red-600 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <p className="text-sm text-red-700 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Goal Input */}
        <GoalInput onGenerate={handleGenerate} isLoading={isLoading} />

        {/* Task Plan */}
        {taskPlan && (
          <TaskPlan
            summary={taskPlan.summary}
            tasks={taskPlan.tasks}
            goalTitle={taskPlan.goalTitle}
            onStatusChange={handleStatusChange}
          />
        )}

        {/* Features Section */}
        {!taskPlan && !isLoading && (
          <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fade-in">
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">
                Smart Breakdown
              </h3>
              <p className="text-sm text-gray-600">
                AI analyzes your goal and creates a detailed task breakdown
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">
                Timeline Planning
              </h3>
              <p className="text-sm text-gray-600">
                Get realistic timelines and deadlines for each task
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">
                Dependency Tracking
              </h3>
              <p className="text-sm text-gray-600">
                Understand which tasks depend on others for optimal sequencing
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

