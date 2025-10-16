# 🎯 Smart Task Planner

An AI-powered task planning application that breaks down your goals into actionable tasks with timelines, dependencies, and priorities using Google's Gemini AI.

![Smart Task Planner](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Gemini AI](https://img.shields.io/badge/Gemini-AI-4285F4?style=for-the-badge&logo=google)

## ✨ Features

- **🤖 AI-Powered Planning**: Uses Google Gemini AI to intelligently break down goals into actionable tasks
- **📅 Timeline Estimation**: Provides realistic deadlines and duration estimates for each task
- **🔗 Dependency Tracking**: Identifies task dependencies to help you sequence work properly
- **📊 Priority Assignment**: Automatically assigns priority levels (high, medium, low) to tasks
- **💾 Persistent Storage**: Save and manage multiple plans with SQLite database
- **📱 Beautiful UI**: Modern, responsive interface built with Tailwind CSS
- **📥 Export Plans**: Download your task plans as Markdown files
- **✅ Progress Tracking**: Update task status (pending, in-progress, completed)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- pnpm package manager
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-task-planner
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   
   **IMPORTANT:** A `.env` file has been created for you, but you MUST add your Gemini API key!
   
   Open the `.env` file in the root directory and add your API key:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   DATABASE_URL="file:./dev.db"
   ```
   
   **Get your free Gemini API key:** Visit [Google AI Studio](https://makersuite.google.com/app/apikey)

4. **Initialize the database**
   ```bash
   pnpm prisma db push
   ```

5. **Run the development server**
   ```bash
   pnpm dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage

### Creating a Task Plan

1. Enter your goal in the text area (e.g., "Launch a product in 2 weeks")
2. Optionally set a target deadline
3. Click "Generate Task Plan"
4. The AI will analyze your goal and create a comprehensive task breakdown

### Managing Tasks

- **View Details**: Each task card shows title, description, priority, duration, and deadline
- **Track Progress**: Update task status using the dropdown menu
- **View Dependencies**: See which tasks depend on others
- **Export**: Download your plan as a Markdown file

### Viewing Saved Plans

1. Click "View Saved Plans" from the home page
2. Select a goal from the list to view its tasks
3. Update task statuses as you make progress
4. Delete plans you no longer need

## 🏗️ Architecture

### Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS, Lucide Icons
- **Backend**: Next.js API Routes
- **Database**: SQLite with Prisma ORM
- **AI**: Google Gemini 1.5 Flash

### Project Structure

```
smart-task-planner/
├── app/
│   ├── api/
│   │   ├── generate/route.ts    # Task generation endpoint
│   │   ├── goals/route.ts       # Goal management endpoints
│   │   └── tasks/route.ts       # Task update endpoints
│   ├── saved/
│   │   └── page.tsx             # Saved plans page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── components/
│   ├── GoalInput.tsx            # Goal input form
│   ├── TaskCard.tsx             # Individual task display
│   └── TaskPlan.tsx             # Task plan display
├── lib/
│   ├── gemini.ts                # Gemini AI integration
│   └── prisma.ts                # Prisma client
├── prisma/
│   └── schema.prisma            # Database schema
└── package.json
```

### Database Schema

**Goal Model**
- `id`: Unique identifier
- `title`: Goal description
- `deadline`: Optional target deadline
- `tasks`: One-to-many relationship with tasks

**Task Model**
- `id`: Unique identifier
- `title`: Task name
- `description`: Detailed description
- `priority`: low | medium | high
- `estimatedDuration`: Time estimate
- `deadline`: Suggested deadline
- `status`: pending | in-progress | completed
- `order`: Task sequence number
- `dependencies`: JSON array of dependent task IDs

## 🔧 API Endpoints

### POST `/api/generate`

Generate a task plan from a goal.

**Request Body:**
```json
{
  "goal": "Launch a product in 2 weeks",
  "deadline": "2025-10-30",
  "saveToDatabase": true
}
```

**Response:**
```json
{
  "success": true,
  "summary": "Plan overview...",
  "tasks": [...],
  "goalId": "abc123"
}
```

### GET `/api/goals`

Retrieve all saved goals with their tasks.

### DELETE `/api/goals?id={goalId}`

Delete a specific goal and its tasks.

### PATCH `/api/tasks`

Update a task's status.

**Request Body:**
```json
{
  "taskId": "task123",
  "status": "in-progress"
}
```

## 🧠 AI Prompting Strategy

The application uses a carefully crafted prompt to ensure high-quality task breakdowns:

1. **Context Setting**: Establishes the AI as a professional project manager
2. **Goal Analysis**: Provides the user's goal and deadline
3. **Structured Output**: Requests JSON format with specific fields
4. **Comprehensive Requirements**: Asks for titles, descriptions, priorities, durations, deadlines, and dependencies
5. **Quality Guidelines**: Instructs the AI to be realistic, logical, and thorough

## 🎨 UI/UX Highlights

- **Gradient Backgrounds**: Modern gradient design using Tailwind
- **Smooth Animations**: Fade-in and slide-up effects for better UX
- **Responsive Layout**: Works seamlessly on desktop and mobile
- **Visual Hierarchy**: Clear priority indicators with color coding
- **Interactive Elements**: Hover effects and smooth transitions
- **Loading States**: Clear feedback during AI generation
- **Error Handling**: User-friendly error messages

## 📦 Scripts

```bash
# Development
pnpm dev          # Start dev server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run linter

# Database
pnpm prisma db push      # Push schema to database
pnpm prisma studio       # Open database GUI
pnpm prisma generate     # Generate Prisma client
```

## 🔒 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | ✅ Yes |
| `DATABASE_URL` | SQLite database file path | ✅ Yes |

## 🚧 Future Enhancements

- [ ] User authentication and multi-user support
- [ ] Task editing and rearrangement
- [ ] Calendar integration
- [ ] Team collaboration features
- [ ] Advanced analytics and progress tracking
- [ ] Mobile app (React Native)
- [ ] Email notifications for deadlines
- [ ] Integration with project management tools (Trello, Asana)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Google Gemini AI for intelligent task generation
- Next.js team for the amazing framework
- Tailwind CSS for beautiful styling utilities
- Prisma for the excellent ORM

## 📞 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Made with ❤️ using Next.js and Google Gemini AI**

