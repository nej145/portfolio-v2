export const toolGroups = [
  {
    id: "frontend",
    description: "Interfaces and responsive layouts for web projects.",
    filter: "Frontend",
    tools: [
      ["HTML", "I use HTML elements to structure portfolio sections, navigation, and forms.", "html"],
      ["React.js", "I used React components to build this portfolio and the Bellevue attendance prototype.", "react"],
      ["Tailwind CSS", "I use Tailwind utilities for spacing, layout, and responsive parts of the portfolio and attendance prototype.", "tailwind"],
    ],
  },
  {
    id: "backend",
    description: "Backend platforms and relational database tools used or explored through learning and coursework.",
    filter: "Backend & Databases",
    tools: [
      ["Supabase", "A backend platform for PostgreSQL, authentication, and storage that I’ve explored in my learning.", "supabase"],
      ["Firebase", "A backend platform for authentication, databases, and hosting that I’ve explored in my learning.", "firebase"],
      ["SQL", "Used in academic database exercises to query, manipulate, and manage relational data.", "sql"],
      ["MySQL", "Used in academic projects for relational database creation and management.", "mysql"],
      ["MySQL Workbench", "Used to design database schemas, create tables, execute SQL queries, and manage database records.", "mysql-workbench"],
    ],
  },
  {
    id: "mobile",
    description: "Mobile development learned through school coursework.",
    filter: "Mobile Dev",
    coursework: true,
    tools: [
      ["Flutter", "I learned Flutter in school for building mobile interfaces from reusable widgets.", "flutter"],
      ["Dart", "I learned Dart in school as the language used to write Flutter apps.", "dart"],
    ],
  },
  {
    id: "game",
    description: "Tools used or explored while developing games.",
    filter: "Game Dev",
    tools: [
      ["C#", "I used C# in Unity for SIKLAB game mechanics and player interactions.", "csharp"],
      ["Unity", "Unity was the game engine I used to develop SIKLAB, including its scenes, NPC interactions, and minigames.", "unity"],
      ["Tripo AI", "A tool I explored for generating 3D assets for game development.", "tripo"],
      ["Unity Asset Store", "A source I explored for finding assets that can be imported into Unity projects.", "unity-asset-store"],
    ],
  },
  {
    id: "project",
    description: "Version control, collaboration, and publishing tools.",
    filter: "Project Tools",
    tools: [
      ["Git", "I use Git to track changes and review the development history of my projects.", "git"],
      ["GitHub", "I use GitHub to host my project repositories and share progress.", "github"],
      ["Google Drive", "Useful for organizing and sharing coursework and project files.", "google-drive"],
      ["Netlify", "A web hosting platform I explored for deploying frontend projects.", "netlify"],
      ["Vercel", "A web hosting platform I explored for deploying React sites and previews.", "vercel"],
    ],
  },
  {
    id: "editors",
    description: "Workspaces used or explored for writing code.",
    filter: "IDEs & Editors",
    tools: [
      ["Microsoft Visual Studio", "An IDE I explored for writing and debugging C#.", "visual-studio"],
      ["VS Code", "I use VS Code to edit my React projects and work with their styles and source files.", "vscode"],
      ["Antigravity", "An AI-assisted editor I explored for working through code changes.", "antigravity"],
    ],
  },
  {
    id: "ai",
    description: "Assistants used or explored for learning and development.",
    filter: "AI Tools",
    tools: [
      ["ChatGPT", "I use ChatGPT to understand concepts, compare approaches, and talk through debugging.", "openai"],
      ["OpenAI Codex", "I use Codex to make code changes and run checks such as lint, builds, and browser tests.", "codex"],
      ["Google Gemini", "I used Gemini for AI-assisted coding during project development.", "gemini"],
    ],
  },
];
