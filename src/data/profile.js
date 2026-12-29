export const PROFILE = {
  name: "Madhav Jha",
  initials: "MJ",
  role: "Full-Stack Developer & Agentic AI",
  location: "Delhi-NCR, India",
  phone: "+91-9060486506",
  email: "madhavjha18557@gmail.com",
  availability: "Open to SDE & AI Engineering Internships / Full-Time 2027",
  summary:
    "Full-Stack Developer specialising in React.js, Node.js, and Express.js, with hands-on experience building secure web apps with JWT authentication and role-based authorization, alongside a LangGraph-based autonomous multi-agent system built with LangChain and the Groq API.",

  links: {
    github: "https://github.com/madhavjha18",
    linkedin: "https://www.linkedin.com/in/madhav-jha-74079531b/",
    leetcode: "https://leetcode.com/u/Madhav_jha18/",
    codeforces: "https://codeforces.com/profile/madhavjha18",
    gfg: "https://www.geeksforgeeks.org/profile/madhavjh1vsl?tab=activity",
    portfolio: "https://myportfolio-sage-ten.vercel.app",
  },

  education: {
    institution: "Galgotias College of Engineering and Technology",
    degree: "B.Tech — Computer Science and Engineering",
    period: "2023 – 2027",
    cgpa: "7.5 / 10 (74.86%)",
    location: "Greater Noida, Delhi-NCR",
  },

  stats: [
    { label: "DSA Problems Solved", value: 800, suffix: "+", detail: "LeetCode · GfG · Codeforces" },
    { label: "LeetCode Solved", value: 550, suffix: "+", detail: "Graphs, Trees, DP, Recursion" },
    { label: "B.Tech CSE CGPA", value: 7.5, suffix: "/10", decimals: 1, detail: "74.86% · Class of 2027" },
    { label: "Core Focus", value: 2, suffix: "x", detail: "MERN Stack & Agentic AI" },
  ],

  marqueeItems: [
    "AGENTIC AI",
    "LANGGRAPH",
    "REACT.JS",
    "NODE.JS",
    "GROQ API",
    "800+ DSA",
    "MONGODB ATLAS",
    "MYSQL & SQLALCHEMY",
    "JWT & RBAC",
    "TAILWIND CSS",
  ],

  projects: [
    {
      id: "multi-agent-dba",
      number: "01",
      title: "Autonomous Multi-Agent System — DBA Tool",
      shortTitle: "Multi-Agent DBA",
      category: "Agentic AI · LangGraph",
      year: "2026",
      featured: true,
      accent: "#d4ff33",
      github: "https://github.com/madhavjha18/Autonomous-Multi-agent-DBA-using-LangChain-langGraph",
      summary:
        "Supervisor-routed multi-agent system where a central LLM supervisor dynamically delegates natural-language database requests to specialized sub-agents — SQL Analyst, Query Optimizer, and Schema Administrator.",
      tech: ["Python", "LangGraph", "LangChain", "Groq API", "MySQL", "SQLAlchemy"],
      metrics: [
        { k: "Sub-Agents", v: "3 Specialized" },
        { k: "Safety", v: "HITL + PII Guard" },
        { k: "Execution", v: "Self-Correcting" },
      ],
      highlights: [
        {
          title: "Multi-Agent Orchestration",
          desc: "Architected a supervisor-routed multi-agent system where a central LLM supervisor node dynamically delegates natural-language database requests to three specialized sub-agents — SQL analyst, query optimizer, and schema administrator — each compiled as an independent LangGraph subgraph with loop-count safety caps.",
        },
        {
          title: "Stateful Graph & Context Management",
          desc: "Designed a typed shared graph state (message history plus routing, status, and loop-count fields) that maintains multi-turn context across a session, using conditional edges so the LLM's own tool-call decisions control looping and termination; result-set truncation and loop caps protect the context window from token blow-up.",
        },
        {
          title: "Privilege Separation & Human-in-the-Loop",
          desc: "Restricted the analyst to read-only SELECT execution via keyword blocking, while all schema-modifying DDL is isolated to a dedicated admin agent gated behind mandatory human approval; catastrophic operations (DROP DATABASE / TRUNCATE) are permanently blocked.",
        },
        {
          title: "PII Guardrails & Self-Correction",
          desc: "Built regex-based PII redaction middleware that masks emails, phone numbers, and card patterns before messages reach the external LLM, and engineered error-driven self-correction that surfaces failed SQL back to the agent for autonomous query rewriting without hardcoded retry logic.",
        },
      ],
      hasArchitectureDiagram: true,
      deepDive: {
        overview:
          "Enterprise databases require strict safety guarantees before an LLM can touch production data. This system separates intent classification from execution using a LangGraph supervisor that routes requests to isolated, loop-capped subgraphs.",
        sections: [
          {
            heading: "Privilege Separation Matrix",
            items: [
              "SQL Analyst Subgraph: Read-only SELECT execution enforced via keyword blocking.",
              "Query Optimizer Subgraph: EXPLAIN plan inspection & index recommendations without data mutation.",
              "Schema Admin Subgraph: Isolated DDL execution gated behind mandatory Human-in-the-Loop (HITL) approval.",
              "Permanent Blocklist: DROP DATABASE and TRUNCATE statements are unconditionally rejected.",
            ],
          },
          {
            heading: "UI & Terminal Experience",
            items: [
              "Multi-turn conversational CLI/interface backed by typed shared graph state.",
              "Real-time regex PII redaction masking emails, phone numbers, and card patterns before external Groq API calls.",
              "Automatic error-driven SQL self-correction that feeds failed queries back to the agent without hardcoded retries.",
            ],
          },
        ],
      },
    },
    {
      id: "mern-task-system",
      number: "02",
      title: "MERN Task Management System",
      shortTitle: "MERN Task Manager",
      category: "Full-Stack · RBAC",
      year: "2025",
      featured: true,
      accent: "#38bdf8",
      github: "https://github.com/madhavjha18/Task-Management-System",
      summary:
        "Full-stack task management web application with React.js frontend, Express.js backend, MongoDB Atlas persistence, JWT authentication, and role-based dashboards.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "JWT", "Tailwind CSS"],
      metrics: [
        { k: "Auth", v: "JWT + RBAC" },
        { k: "Database", v: "MongoDB Atlas" },
        { k: "API", v: "RESTful CRUD" },
      ],
      highlights: [
        {
          title: "Full-Stack Cloud Architecture",
          desc: "Built a full-stack task management web application with a React.js frontend, Express.js backend, and MongoDB Atlas database for persistent cloud data storage.",
        },
        {
          title: "JWT & Role-Based Authorization",
          desc: "Implemented JWT-based authentication, protected routes, and role-based authorization (RBAC) for secure user and admin workflows.",
        },
        {
          title: "Interactive Dashboards & Activity Logs",
          desc: "Designed responsive dashboards for task creation, status tracking, activity logs, and deadline monitoring, backed by REST API endpoints for CRUD operations and user management.",
        },
      ],
      deepDive: {
        overview:
          "Built for teams needing clear accountability without bloat. The application pairs a responsive React + Tailwind dashboard with a stateless JWT-authenticated Express REST API and MongoDB Atlas persistence.",
        sections: [
          {
            heading: "Role-Based Access Control (RBAC)",
            items: [
              "Admin Role: Create/assign tasks, manage user accounts, monitor global deadline & activity logs.",
              "User Role: View assigned tasks, update completion status, and track personal deadlines.",
              "Protected Routes: Both frontend React Router guards and backend Express JWT middleware verify token signatures and roles.",
            ],
          },
          {
            heading: "UI & Dashboard Layout",
            items: [
              "Overview cards displaying active, pending, and overdue task counts at a glance.",
              "Status tracking columns with instant optimistic UI updates and activity audit trails.",
              "Responsive sidebar & mobile-friendly action sheets styled with Tailwind CSS.",
            ],
          },
        ],
      },
    },
    {
      id: "blackjack-oop",
      number: "03",
      title: "Blackjack Game Engine",
      shortTitle: "Blackjack OOP",
      category: "Python · OOP Architecture",
      year: "2024",
      featured: false,
      accent: "#a78bfa",
      summary:
        "Modular Python implementation of standard Blackjack rules featuring randomized shuffling, dynamic Ace scoring, dealer AI, and clean Object-Oriented state management.",
      tech: ["Python", "OOP", "State Management", "CLI"],
      metrics: [
        { k: "Paradigm", v: "Modular OOP" },
        { k: "Logic", v: "Dynamic Ace" },
        { k: "Validation", v: "Edge-Safe" },
      ],
      highlights: [
        {
          title: "Standard Rules & Dealer Logic",
          desc: "Implemented standard Blackjack rules including card dealing, randomized shuffling, player actions, and automated dealer hit/stand logic.",
        },
        {
          title: "Reusable Scoring & Ace Handling",
          desc: "Designed reusable functions for score calculation, flexible 11/1 Ace handling, input validation, and gameplay state management.",
        },
        {
          title: "Clean OOP Organization",
          desc: "Applied Object-Oriented Programming concepts and modular code organization to maximize readability and maintainability.",
        },
      ],
      deepDive: {
        overview:
          "A clean Python Object-Oriented implementation of classic Blackjack (21), engineered around predictable state transitions, input validation, and dynamic Ace valuation.",
        playableBlackjack: true,
        sections: [
          {
            heading: "Official Game Rules Implemented",
            items: [
              "Objective: Reach a hand total as close to 21 as possible without going over (Bust).",
              "Card Values: Number cards (2–10) = face value; Face cards (J, Q, K) = 10; Ace (A) = 11 or automatically adjusts to 1 if 11 would cause a bust.",
              "Initial Deal: Both player and dealer receive 2 cards; one dealer card remains hidden until the player stands.",
              "Player Actions: Hit (draw another card) or Stand (end turn and let the dealer play).",
              "Dealer Logic: Dealer must hit until reaching a total of 17 or higher, then compare hands for Win / Loss / Push.",
            ],
          },
          {
            heading: "UI & Gameplay Flow",
            items: [
              "Structured CLI prompts showing current hand, live score, and dealer's visible up-card.",
              "Input validation preventing invalid commands or crashes mid-round.",
              "Modular functions & OOP classes separating Deck shuffling, Hand scoring, and Game loop state.",
            ],
          },
        ],
      },
    },
    {
      id: "frontend-mentor",
      number: "04",
      title: "Frontend Mentor UI Suite",
      shortTitle: "Frontend UI Suite",
      category: "UI Engineering · Responsive",
      year: "2025",
      featured: false,
      accent: "#34d399",
      github: "https://github.com/madhavjha18/frontend-mentor-challenges",
      live: "https://frontend-mentor-challenges-beta-eight.vercel.app",
      summary:
        "Collection of pixel-accurate, responsive frontend challenges exploring modern CSS Grid/Flexbox layouts, micro-interactions, and accessible DOM state.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Vercel"],
      metrics: [
        { k: "Hosting", v: "Vercel Live" },
        { k: "Focus", v: "Pixel Precision" },
        { k: "Layout", v: "Fluid Grid" },
      ],
      highlights: [
        {
          title: "Precision UI Craft",
          desc: "Translated complex design specs into responsive, cross-browser web interfaces with clean semantic HTML and modern CSS.",
        },
        {
          title: "Interactive DOM Components",
          desc: "Built interactive states, keyboard-accessible controls, and fluid mobile-to-desktop breakpoints.",
        },
      ],
      deepDive: {
        overview:
          "A curated collection of frontend engineering challenges focused on translating Figma/design specs into pixel-accurate, accessible, and responsive web interfaces.",
        sections: [
          {
            heading: "UI & Layout Craft",
            items: [
              "CSS Grid & Flexbox architectures that adapt seamlessly from 375px mobile to 1440px+ desktop.",
              "Semantic HTML5 landmarks, keyboard-focusable controls, and high-contrast interactive states.",
              "Deployed continuously to Vercel for instant live previewing.",
            ],
          },
        ],
      },
    },
  ],

  skills: [
    {
      category: "AI & Agentic Systems",
      badge: "01",
      accent: "#d4ff33",
      items: ["LangGraph", "LangChain", "Groq API", "Multi-Agent Orchestration", "HITL Guardrails", "PII Redaction"],
    },
    {
      category: "Frontend Engineering",
      badge: "02",
      accent: "#38bdf8",
      items: ["React.js", "Tailwind CSS", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive Design"],
    },
    {
      category: "Backend & APIs",
      badge: "03",
      accent: "#34d399",
      items: ["Node.js", "Express.js", "RESTful APIs", "JWT Authentication", "RBAC", "Python"],
    },
    {
      category: "Databases & ORM",
      badge: "04",
      accent: "#a78bfa",
      items: ["MongoDB", "MongoDB Atlas", "MySQL", "SQLAlchemy", "SQL"],
    },
    {
      category: "Languages & CS Core",
      badge: "05",
      accent: "#fb7185",
      items: ["C++", "DSA (800+)", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
    },
    {
      category: "Tooling & Cloud",
      badge: "06",
      accent: "#fbbf24",
      items: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "Netlify"],
    },
  ],

  achievements: [
    {
      platform: "LeetCode",
      count: "550+",
      label: "DSA Problems Solved",
      url: "https://leetcode.com/u/Madhav_jha18/",
      topics: "Graphs · Trees · Dynamic Programming · Recursion",
    },
    {
      platform: "GeeksforGeeks",
      count: "100+",
      label: "Algorithmic Challenges",
      url: "https://www.geeksforgeeks.org/profile/madhavjh1vsl?tab=activity",
      topics: "Data Structures · Greedy · Sliding Window",
    },
    {
      platform: "Codeforces",
      count: "50+",
      label: "Competitive Contests & Problems",
      url: "https://codeforces.com/profile/madhavjha18",
      topics: "Number Theory · Binary Search · Constructive",
    },
    {
      platform: "Total Footprint",
      count: "800+",
      label: "Combined DSA Mastery",
      url: "https://github.com/madhavjha18",
      topics: "Full-Stack MERN & Agentic AI Shipping",
    },
  ],
};
