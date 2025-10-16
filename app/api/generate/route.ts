import { NextRequest, NextResponse } from "next/server";
import { generateTaskBreakdown } from "@/lib/gemini";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { goal, deadline, saveToDatabase = true } = body;

    if (!goal || typeof goal !== "string" || goal.trim().length === 0) {
      return NextResponse.json(
        { error: "Goal is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    // Generate task breakdown using Gemini AI
    const taskBreakdown = await generateTaskBreakdown(goal, deadline);

    // Save to database if requested
    let savedGoal = null;
    if (saveToDatabase) {
      savedGoal = await prisma.goal.create({
        data: {
          title: goal,
          deadline: deadline || null,
          tasks: {
            create: taskBreakdown.tasks.map((task, index) => ({
              title: task.title,
              description: task.description,
              priority: task.priority,
              estimatedDuration: task.estimatedDuration,
              deadline: task.deadline,
              order: index,
              dependencies: JSON.stringify(task.dependencies),
            })),
          },
        },
        include: {
          tasks: {
            orderBy: {
              order: "asc",
            },
          },
        },
      });
    }

    return NextResponse.json({
      success: true,
      summary: taskBreakdown.summary,
      tasks: taskBreakdown.tasks,
      goalId: savedGoal?.id,
      savedGoal,
    });
  } catch (error) {
    console.error("Error generating task breakdown:", error);
    return NextResponse.json(
      {
        error: "Failed to generate task breakdown",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

