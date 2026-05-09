
import { ExperienceItem, ProjectItem, SkillCategory } from './types';

export const RESUME_URL = "https://drive.google.com/file/d/15OL7-ICUACfg_yiMwx422BQ6H29636FF/view?usp=sharing";

export const EXPERIENCE: ExperienceItem[] = [
  {
    year: "May 2024 - Present",
    role: "Senior Software Engineer",
    company: "Gently US Inc",
    location: "Los Angeles, CA",
    achievements: [
      "Built AI-powered pipelines and event-driven microservices from the ground up — including a GPT-4 RAG support agent with 85% autonomous resolution and an SQS-based ingestion system handling 20K+ daily events. Owned architecture decisions across the full stack, from LLM infrastructure to Kubernetes CI/CD on EKS.",
    ],
    isCurrent: true
  },
  {
    year: "Aug 2023 - May 2024",
    role: "Software Developer",
    company: "Helping Hands",
    location: "AZ, USA",
    achievements: [
      "Designed a multi-stage LangChain resume parsing pipeline and a Kafka-based fan-out notification system supporting parallel email, push, and in-app delivery. Built and scaled a domain-driven microservices backend to 106 QPS under 120ms latency.",
    ]
  },
  {
    year: "Jun 2020 - Aug 2021",
    role: "Software Developer",
    company: "Carrefour",
    location: "Dubai, UAE",
    achievements: [
      "Led a zero-downtime PostgreSQL-to-Cosmos DB migration for terabytes of data using a dual-write strategy, cutting infrastructure costs by 60%. Re-architected the Seller Management domain from REST to event-driven using Azure Service Bus and the Outbox Pattern for guaranteed delivery.",
    ]
  },
  {
    year: "Jun 2019 - Jul 2019",
    role: "Software Engineer Intern",
    company: "IIT Roorkee",
    location: "Roorkee, India",
    achievements: [
      "Contributed to Samsung-sponsored speech synthesis project based on Google Tacotron 2 research paper utilizing CNN, LSTM, and Google WaveNet. Minimized prediction model size by 20%, by hyper-parameter tuning and pruning. Refined dataset quality by analyzing and modifying 3 existing Corpuses using python scripts."
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "AI Trader View", 
    githubUrl: "https://github.com/adi199/ai-trader-view",
    description: "AI-powered stock analysis dashboard built with Next.js, LangChain, and OpenAI. Features real-time charting with a composable indicator layer and strict Zod-validated data contracts between LLM outputs and UI.",
    image: "https://picsum.photos/seed/analytics/800/400",
    tags: ["Python", "RAG", "AI", "Next.js", "LangChain", "OpenAI", "Zod", "Tailwind"],
  },
  {
    title: "AI Resume Intelligence Platform",
    githubUrl: "https://github.com/adi199/ai-trader-view",
    description: "Offline-first Electron + React desktop app that runs LangChain with Groq's streaming API entirely locally — keeping resume data private while delivering real-time structured feedback via schema-driven JSON rendering.",
    image: "https://picsum.photos/seed/gateway/800/400",
    tags: ["AI", "LangChain", "PostgreSQL", "AWS"]
  },
  {
    title: "Java-Based Database Management System",
    githubUrl: "https://github.com/adi199/Java-Based-Database-Management-System",
    description: "Designed a high-performance database management system (RDBMS) from the ground up using Java. Incorporated optimized data structures such as B+ Trees to enhance data storage, manipulation, and retrieval processes. Achieved a 15% improvement in query performance and reduced disk reads by 30%, demonstrating significant efficiency gains",
    image: "https://picsum.photos/seed/gateway/800/400",
    tags: ["Java", "Algorithms"]
  },
  {
    title: "Pose correction Trainer",
    githubUrl: "https://github.com/adi199/pose-correction",
    description: "Programmed a Python application to identify and track body joints with minimum 50% confidence by utilizing MediaPipe.Effectively identified and categorized inaccurate poses with an 96% precision, using KNN model",
    image: "https://picsum.photos/seed/gateway/800/400",
    tags: ["Python", "Computer Vision", "KNN"]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Languages",
    icon: "devices",
    skills: ["Java", "Python", "TypeScript", "JavaScript", "Go"],
    colorClass: "from-purple-500/20 to-blue-500/10 text-purple-400"
  },
  {
    title: "Backend",
    icon: "dns",
    skills: ["Node.js", "Spring Boot", "Express", "NestJS", "GraphQL", "GRPC"],
    colorClass: "from-blue-500/20 to-purple-500/10 text-blue-400"
  },
  {
    title: "Infrastructure",
    icon: "water_pump",
    skills: ["Docker", "Github Actions", "Redis", "Kafka", "Kubernetes", "RabbitMQ"],
    colorClass: "from-pink-500/20 to-orange-500/10 text-green-400"
  },
  {
    title: "Databases",
    icon: "database",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "Cassandra", "ElasticSearch"],
    colorClass: "from-pink-500/20 to-orange-500/10 text-pink-400"
  },
  {
    title: "AI/ML",
    icon: "smart_toy",
    skills: ["RAG", "FAISS", "LangChain", "Gemini", "OpenCV", "Scikit-Learn", "PyTorch", "TensorFlow"],
    colorClass: "from-pink-500/20 to-orange-500/10 text-white-400"
  },
  {
    title: "Cloud",
    icon: "cloud",
    skills: ["AWS ( Lambda, SQS, S3, EKS", "Azure ( Service Bus )", "GCP ( Vertex AI, Cloud Run )"],
    colorClass: "from-pink-500/20 to-orange-500/10 text-orange-400"
  }
];
