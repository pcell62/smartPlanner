import { GoogleGenerativeAI } from "@google/generative-ai";

function getGenAI() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set in environment variables");
  }
  return new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
}

export interface TaskBreakdown {
  tasks: Array<{
    title: string;
    description: string;
    priority: "low" | "medium" | "high";
    estimatedDuration: string;
    deadline: string;
    dependencies: string[];
  }>;
  summary: string;
}

export async function generateTaskBreakdown(
  goal: string,
  deadline?: string
): Promise<TaskBreakdown> {
  const genAI = getGenAI();
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const deadlineText = deadline
    ? `The goal should be completed by ${deadline}. and today's date is ${new Date().toISOString().split('T')[0]}.`
    : "";

  const prompt = `You are a professional project manager and task breakdown expert. Break down the following goal into actionable tasks with timelines and dependencies.

Goal: ${goal}
${deadlineText}

Please analyze this goal and create a comprehensive task breakdown. For each task, provide:
1. A clear, actionable title
2. A detailed description of what needs to be done
3. Priority level (low, medium, or high)
4. Estimated duration (e.g., "2 hours", "3 days", "1 week")
5. Suggested deadline (relative to the start date or absolute if a goal deadline is provided)
6. Dependencies (which other tasks must be completed first, reference by task number)

Return ONLY a valid JSON object with this exact structure:
{
  "summary": "A brief overview of the plan and approach",
  "tasks": [
    {
      "title": "Task title",
      "description": "Detailed description",
      "priority": "high",
      "estimatedDuration": "2 days",
      "deadline": "YYYY-MM-DD or relative like 'Day 3'",
      "dependencies": []
    }
  ]
}

Make sure to:
- Order tasks logically based on dependencies
- Be realistic with time estimates
- Consider parallel tasks that can be done simultaneously
- Include all necessary steps from planning to completion
- Use proper JSON formatting (no markdown, no extra text)`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  // Extract JSON from response (handle markdown code blocks if present)
  let jsonText = text.trim();
  if (jsonText.startsWith("```json")) {
    jsonText = jsonText.replace(/```json\n?/g, "").replace(/```\n?/g, "");
  } else if (jsonText.startsWith("```")) {
    jsonText = jsonText.replace(/```\n?/g, "");
  }

  const taskBreakdown = JSON.parse(jsonText) as TaskBreakdown;
  return taskBreakdown;
}

