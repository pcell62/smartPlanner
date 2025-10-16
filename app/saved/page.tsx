"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TaskPlan from "@/components/TaskPlan";
import { ArrowLeft, Trash2, Loader2 } from "lucide-react";
import Link from "next/link";

interface Task {
  id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  estimatedDuration: string;
  deadline: string;
  dependencies: string[];
  status: string;
}

interface Goal {
  id: string;
  title: string;
  deadline: string | null;
  createdAt: string;
  tasks: Task[];
}

export default function SavedPlans() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const response = await fetch("/api/goals");
      const data = await response.json();
      if (data.success) {
        setGoals(data.goals);
      }
    } catch (error) {
      console.error("Failed to fetch goals:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (goalId: string) => {
    if (!confirm("Are you sure you want to delete this plan?")) return;

    try {
      const response = await fetch(`/api/goals?id=${goalId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setGoals(goals.filter((g) => g.id !== goalId));
        if (selectedGoal?.id === goalId) {
          setSelectedGoal(null);
        }
      }
    } catch (error) {
      console.error("Failed to delete goal:", error);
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
        setGoals(
          goals.map((goal) => ({
            ...goal,
            tasks: goal.tasks.map((task) =>
              task.id === taskId ? { ...task, status } : task
            ),
          }))
        );

        if (selectedGoal) {
          setSelectedGoal({
            ...selectedGoal,
            tasks: selectedGoal.tasks.map((task) =>
              task.id === taskId ? { ...task, status } : task
            ),
          });
        }
      }
    } catch (error) {
      console.error("Failed to update task status:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your plans...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-800">Saved Plans</h1>
          <p className="text-gray-600 mt-2">
            View and manage your previously generated task plans
          </p>
        </div>

        {goals.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              No saved plans yet
            </h2>
            <p className="text-gray-500 mb-6">
              Start by creating your first task plan!
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-semibold"
            >
              Create New Plan
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Goals List */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Your Goals ({goals.length})
                </h2>
                <div className="space-y-3 max-h-[calc(100vh-200px)] overflow-y-auto">
                  {goals.map((goal) => (
                    <div
                      key={goal.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedGoal?.id === goal.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-blue-300"
                      }`}
                      onClick={() => setSelectedGoal(goal)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-800 text-sm line-clamp-2">
                          {goal.title}
                        </h3>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(goal.id);
                          }}
                          className="text-red-500 hover:text-red-700 transition-colors flex-shrink-0 ml-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-xs text-gray-500 space-y-1">
                        <p>{goal.tasks.length} tasks</p>
                        <p>
                          {new Date(goal.createdAt).toLocaleDateString()}
                        </p>
                        {goal.deadline && (
                          <p className="text-blue-600">
                            Due: {goal.deadline}
                          </p>
                        )}
                      </div>
                      <div className="mt-2 flex gap-1">
                        <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded">
                          {
                            goal.tasks.filter((t) => t.status === "completed")
                              .length
                          }{" "}
                          done
                        </span>
                        <span className="text-xs px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded">
                          {
                            goal.tasks.filter(
                              (t) => t.status === "in-progress"
                            ).length
                          }{" "}
                          in progress
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Selected Goal Details */}
            <div className="lg:col-span-2">
              {selectedGoal ? (
                <TaskPlan
                  summary={`Goal created on ${new Date(
                    selectedGoal.createdAt
                  ).toLocaleDateString()}`}
                  tasks={selectedGoal.tasks.map((task) => ({
                    ...task,
                    dependencies: typeof task.dependencies === 'string'
                      ? JSON.parse(task.dependencies)
                      : task.dependencies || [],
                  }))}
                  goalTitle={selectedGoal.title}
                  onStatusChange={handleStatusChange}
                />
              ) : (
                <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-10 h-10 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    Select a goal to view details
                  </h3>
                  <p className="text-gray-500">
                    Click on a goal from the list to see its task breakdown
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

