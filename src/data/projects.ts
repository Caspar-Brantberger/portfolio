import type { Project } from "../types/projects";

export const projects: Project[] = [
  {
    id: "gamemarket",
    title: "GameMarket",
    description:
      "A fullstack marketplace for buying and selling video games, inspired by Blocket.",
    category: "Fullstack Development",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
    ],
    features: [
      "JWT authentication and authorization",
      "REST API with layered architecture",
      "Listing and profile management",
      "Request validation with Zod",
      "Password hashing and rate limiting",
    ],
    status: "MVP",
    githubUrl: "https://github.com/Caspar-Brantberger/GameMarket",
    featured: true,
    images:[
      '/images/projects/gamemarket/game2.jpg',
    '/images/projects/gamemarket/game3.jpg',
    '/images/projects/gamemarket/game4.jpg'
    ]
  },
  {
    id: "ph-suggestion-engine",
    title: "PH Suggestion Engine",
    description:
      "A machine learning recommendation engine designed to match nurses with relevant work shifts based on experience, preferences and location.",
    category: "Python & Machine Learning",
    technologies: ["Python", "LightGBM", "FastAPI", "PostgreSQL", "JWT"],
    features: [
      "Machine learning-based recommendations",
      "Feature engineering and data preprocessing",
      "Shift scoring and ranking",
      "Authenticated REST API",
      "Geographical distance calculations",
    ],
    status: "MVP",
    githubUrl: "https://github.com/Caspar-Brantberger/ExamensArbete",
    featured: true,
  },
  {
    id: "getswole",
    title: "GetSwoleBooking",
    description:
      "A fullstack gym booking and management system currently under development.",
    category: "Fullstack Development",
    technologies: ["Java", "Spring Boot", "React", "TypeScript", "PostgreSQL"],
    features: ["Separated frontend and backend architecture"],
    status: "In progress",
    githubUrl: "https://github.com/Caspar-Brantberger/GetSwoleBooking",
    featured: true,
  },
  {
    id: "digitalwhiteboard",
    title: "DigitalWhiteBoard",
    description:
      "A Trello-inspired project management application focused on simple onboarding and clear workflows.",
    category: "Fullstack Development",
    technologies: ["Java", "Docker"],
    features: [
      "Separated frontend and backend architecture",
      "Docker Compose configuration",
    ],
    status: "In progress",
    githubUrl: "https://github.com/Caspar-Brantberger/DigitalWhiteBoard",
    featured: true,
  },
  {
    id: "battery-management",
    title: "Battery Management",
    description:
      "A battery charging simulation designed to optimize charging based on electricity prices and household consumption.",
    category: "Java & Backend Development",
    technologies: ["Java", "Spring Boot", "Python", "REST API"],
    features: [
      "Charging optimization strategies",
      "Battery status monitoring",
      "Manual charging controls",
    ],
    status: "Completed",
    githubUrl: "https://github.com/Caspar-Brantberger/BatteryManagement",
    featured: false,
  },
  {
    id: "diabetes-predictor",
    title: "Diabetes Predictor API",
    description:
      "An academic machine learning project that predicts diabetes risk based on clinical input data.",
    category: "Python & Machine Learning",
    technologies: ["Python", "Flask", "Machine Learning", "JWT"],
    features: [
      "Machine learning predictions",
      "Missing value handling",
      "Feature scaling",
      "Authenticated API endpoints",
    ],
    status: "Completed",
    githubUrl: "https://github.com/Caspar-Brantberger/DiabetesPredictor-API",
    featured: false,
  },
  {
    id: "minesweeper",
    title: "Minesweeper",
    description:
      "A terminal-based implementation of Minesweeper using C++ and object-oriented programming.",
    category: "C++ Development",
    technologies: ["C++", "OOP", "Recursion"],
    features: [
      "Recursive board exploration",
      "Mine detection",
      "Game state management",
    ],
    status: "Completed",
    githubUrl: "https://github.com/Caspar-Brantberger/Minesweeper",
    featured: false,
  },
  {
    id: "weather-app",
    title: "Weather App",
    description:
      "A mobile weather application displaying current conditions and hourly forecasts.",
    category: "Frontend & Mobile Development",
    technologies: ["React Native", "TypeScript", "Expo", "REST API"],
    features: [
      "OpenWeatherMap API integration",
      "City-based weather information",
      "Hourly forecasts",
    ],
    status: "Completed",
    githubUrl: "https://github.com/Caspar-Brantberger/react-native-weather",
    featured: false,
  },

{
  id: 'movie-microservices',
  title: 'Movie Review Microservices',
  description:
    'A microservice-based movie management system that integrates with a separate review service.',
  category: 'Java & Backend Development',
  technologies: [
    'Java',
    'Spring Boot',
    'Microservices',
    'REST API'
  ],
  features: [
    'Communication between independent services',
    'Movie management with CRUD operations',
    'Integration with a movie review service',
    'Distributed backend architecture'
  ],
  status: 'Completed',
  githubUrl:
    'https://github.com/Caspar-Brantberger/MicroFinal',
  featured: false
},
{
  id: 'messaging-api',
  title: 'Channel & Messaging API',
  description:
    'A backend application for managing messaging channels and messages using Spring JPA.',
  category: 'Java & Backend Development',
  technologies: [
    'Java',
    'Spring Boot',
    'Spring Data JPA',
    'REST API',
    'SQL'
  ],
  features: [
    'Channel and message management',
    'CRUD operations',
    'Relational data persistence',
    'RESTful endpoints'
  ],
  status: 'Completed',
  githubUrl:
    'https://github.com/Caspar-Brantberger/JPAEXAMINATIONFINAL1',
  featured: false
},
{
  id: 'backend-testing',
  title: 'Backend Testing & Quality Assurance',
  description:
    'A Java backend testing project demonstrating multiple testing strategies for user management functionality.',
  category: 'Java & Backend Development',
  technologies: [
    'Java',
    'Spring Boot',
    'Maven',
    'Software Testing'
  ],
  features: [
    'Unit testing',
    'Component testing',
    'HTTP integration testing',
    'Repository mocking',
    'Isolated test environments',
    'User validation and persistence testing'
  ],
  status: 'Completed',
  githubUrl:
    'https://github.com/Caspar-Brantberger/EximantionsTesterFinal',
  featured: false
},
{
  id: 'library-management',
  title: 'Library Management System',
  description:
    'A terminal-based library management system for handling books, customers and book loans.',
  category: 'Java & Backend Development',
  technologies: [
    'Java',
    'SQL',
    'MySQL'
  ],
  features: [
    'Book borrowing and returning',
    'Customer management',
    'Book availability tracking',
    'Relational database design',
    'Foreign key relationships'
  ],
  status: 'Completed',
  githubUrl:
    'https://github.com/Caspar-Brantberger/Library',
  featured: false
}
,{
  id: 'contact-management',
  title: 'Contact Management System',
  description:
    'A collaborative Java project for managing and organizing contacts.',
  category: 'Java & Backend Development',
  technologies: ['Java', 'OOP'],
  features: [
    'Contact creation and management',
    'Search functionality',
    'Login functionality',
    'Object-oriented architecture',
    'Collaborative development'
  ],
  status: 'Completed',
  githubUrl:
    'https://github.com/Caspar-Brantberger/Grupp-uppgift-Den-gula-boken',
  featured: false
},
{
  id: 'github-actions',
  title: 'Automated Testing & CI',
  description:
    'A Java project demonstrating automated testing using GitHub Actions.',
  category: 'Java & Backend Development',
  technologies: ['Java', 'Maven', 'GitHub Actions', 'CI/CD'],
  features: [
    'Automated test execution',
    'Continuous integration workflows',
    'Controller testing',
    'Maven build management'
  ],
  status: 'Completed',
  githubUrl:
    'https://github.com/Caspar-Brantberger/github-actions',
  featured: false
},
{
  id: 'integration-testing',
  title: 'Integration & Component Testing',
  description:
    'A Spring Boot project exploring multiple backend testing strategies.',
  category: 'Java & Backend Development',
  technologies: ['Java', 'Spring Boot', 'MockMVC', 'Maven'],
  features: [
    'Service layer testing',
    'MockMVC integration testing',
    'Component testing',
    'HTTP endpoint testing'
  ],
  status: 'Completed',
  githubUrl:
    'https://github.com/Caspar-Brantberger/ci-intergrations-test',
  featured: false
},
{
  id: 'tic-tac-toe',
  title: 'Tic-Tac-Toe',
  description:
    'A Java implementation of Tic-Tac-Toe focused on object-oriented programming and game logic.',
  category: 'Java & Backend Development',
  technologies: ['Java', 'OOP'],
  features: [
    'Game board management',
    'Player management',
    'Separated game logic'
  ],
  status: 'Completed',
  githubUrl:
    'https://github.com/Caspar-Brantberger/TicTacToe-Exam',
  featured: false
},
{
  id: 'react-todo',
  title: 'React Task Management',
  description:
    'A task management application built with React and TypeScript, focusing on reusable components and state management.',
  category: 'Frontend & Mobile Development',
  technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
  features: [
    'Task creation',
    'Task completion management',
    'Reusable React components',
    'TypeScript interfaces',
    'React state management'
  ],
  status: 'Completed',
  githubUrl:
    'https://github.com/Caspar-Brantberger/mu24react-todoapp',
  featured: false
},
{
  id: 'javascript-todo',
  title: 'Vanilla JavaScript Todo App',
  description:
    'A lightweight task management application built entirely without external frameworks.',
  category: 'Frontend & Mobile Development',
  technologies: ['JavaScript', 'HTML', 'CSS', 'LocalStorage'],
  features: [
    'DOM manipulation',
    'Event handling',
    'Task creation and deletion',
    'Task completion tracking',
    'Persistent browser storage'
  ],
  status: 'Completed',
  githubUrl:
    'https://github.com/Caspar-Brantberger/MU24-frontend-intro-exam',
  featured: false
},
{
  id: 'spotify-ml',
  title: 'Spotify Popularity Prediction',
  description:
    'A machine learning project investigating song popularity and the impact of class imbalance on classification performance.',
  category: 'Python & Machine Learning',
  technologies: [
    'Python',
    'Scikit-learn',
    'Jupyter',
    'Logistic Regression',
    'RandomOverSampler'
  ],
  features: [
    'Data preprocessing',
    'Binary classification',
    'Class imbalance handling',
    'Model evaluation',
    'ROC curve analysis',
    'Precision, recall and F1-score analysis'
  ],
  status: 'Completed',
  githubUrl:
    'https://github.com/Caspar-Brantberger/JupyterLabPro',
  featured: false
},
{
  id: 'history-tracker',
  title: 'Recent History Tracker',
  description:
    'A Python implementation of a capacity-limited message history tracker.',
  category: 'Python & Machine Learning',
  technologies: ['Python', 'OOP', 'Data Structures'],
  features: [
    'Capacity-limited message storage',
    'Automatic removal of oldest messages',
    'Message history retrieval',
    'Python type hints',
    'Encapsulated class implementation'
  ],
  status: 'Completed',
  githubUrl:
    'https://github.com/Caspar-Brantberger/HistoryTrackerTest',
  featured: false
}

];
