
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
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "AI Book Recommendation System", 
    description: "System leverages word embeddings for semantic understanding, Retrieval-Augmented Generation (RAG) to combine knowledge retrieval with generative models, and vector search algorithms like FAISS for efficient similarity matching, enabling precise, context-aware personalized recommendation",
    image: "https://picsum.photos/seed/analytics/800/400",
    tags: ["Python", "RAG", "AI"]
  },
  {
    title: "AI-Powered Notebook Assistant",
    description: "Architected an AI-powered notebook assistant leveraging Langchain, Google Gemini, and PostgreSQL for efficient data processing and context extraction. Integrated with cloud-based systems like AWS Lambda and S3 for real-time document analysis, enabling seamless knowledge management and automation",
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
  },
  {
    title: "Chat Forever",
    githubUrl: "https://github.com/adi199/ChatForever",
    description: "Developed a real-time chat application using React, Node.js, and Socket.io. Implemented features like user authentication, group chats, and message persistence with MongoDB. Ensured secure communication through JWT tokens and encrypted data transmission.",
    image: "https://picsum.photos/seed/gateway/800/400",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"]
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
