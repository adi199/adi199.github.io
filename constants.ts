import type { ProjectItem, SkillGroup, TimelineItem } from './types';

export const RESUME_URL = 'https://drive.google.com/file/d/15OL7-ICUACfg_yiMwx422BQ6H29636FF/view?usp=sharing';
export const GITHUB_URL = 'https://github.com/adi199';
export const LINKEDIN_URL = 'https://linkedin.com/in/aditya--singh';
export const EMAIL = 'adi.singh199@gmail.com';

export const EXPERIENCE: TimelineItem[] = [
  {
    when: 'May 2024 to now, San Francisco',
    title: 'Gently',
    role: 'Lead Software Engineer',
    summary:
      'Gently handles last-mile delivery for online brands. I work across its internal tools, backend services and merchant integrations, and build AI agents for the operations team.',
    place: 'sf',
    placeAlt: 'Pixel art of the Golden Gate Bridge and the San Francisco skyline at sunset',
  },
  {
    when: 'Aug 2023 to May 2024, Arizona',
    title: 'Helping Hands',
    role: 'Software Developer',
    summary:
      'A platform that matched job seekers with work. I worked on its backend, from user profiles and matching to notifications and resume parsing.',
    place: 'az',
    placeAlt: 'Pixel art of saguaro cacti and red buttes in Arizona',
  },
  {
    when: 'Jun 2020 to Aug 2021, Dubai',
    title: 'Carrefour',
    role: 'Software Developer',
    summary:
      'I worked on the backend services behind Carrefour’s online store. That ranged from product data and order emails to processing daily sales, and included moving older services to newer systems.',
    place: 'dubai',
    placeAlt: 'Pixel art of the Dubai skyline across the water',
  },
  {
    when: 'Jun to Jul 2019, Roorkee, India',
    title: 'IIT Roorkee',
    role: 'Software Engineer Intern',
    summary:
      'A research internship in speech synthesis, sponsored by Samsung, where I worked on training data and model size.',
    place: 'roorkee',
    placeAlt: 'Pixel art of a canal bridge below the Himalayas',
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    when: '2021 to 2023, Dallas',
    title: 'University of Texas at Dallas',
    role: 'M.S. Computer Science',
    place: 'dallas',
    placeAlt: 'Pixel art of the Dallas skyline at night',
  },
  {
    when: '2017 to 2021, Himachal Pradesh, India',
    title: 'Chitkara University',
    role: 'B.S. Computer Science',
    place: 'himachal',
    placeAlt: 'Pixel art of terraced hills and cedar trees below snowy peaks in Himachal Pradesh',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'AI Trader View',
    url: 'https://github.com/adi199/ai-trader-view',
    description:
      'Ask about a stock and a group of agents works out an answer, drawing support and resistance lines on the live chart as it goes.',
    tech: 'LangGraph, FastAPI, Next.js',
    picture: 'trader',
    pictureAlt: 'A stock chart filling in on a monitor',
  },
  {
    title: 'RAG System',
    url: 'https://github.com/adi199/rag-system',
    description:
      'Ask questions across a pile of investor PDFs. It searches by keyword and by meaning at once, reranks what it finds, and cites the source of every answer.',
    tech: 'Python, Postgres with pgvector, LlamaParse',
    picture: 'rag',
    pictureAlt: 'Books lighting up on a shelf and being cited on an open page',
  },
  {
    title: 'Report Snackbites',
    url: 'https://github.com/adi199/report-snackbites',
    description:
      'Drop in a long earnings report and an agent turns it into a short visual story, building each chart on screen as it reads.',
    tech: 'LangChain, FastAPI, React',
    picture: 'snack',
    pictureAlt: 'A bitten report beside a plate of chart-shaped snacks',
  },
  {
    title: 'DavisBase',
    url: 'https://github.com/adi199/Java-Based-Database-Management-System',
    description:
      'A relational database written from scratch with four classmates. Tables and indexes are stored as B+ trees, so a lookup only touches a few pages.',
    tech: 'Java',
    picture: 'davis',
    pictureAlt: 'A pine tree whose lanterns light up along a search path',
  },
  {
    title: 'Resume Reviewer',
    url: 'https://github.com/adi199/resume-reviewer',
    description:
      'A desktop app that compares a resume with a job description and streams back what matches and what’s missing.',
    tech: 'Electron, React, LangChain',
    picture: 'resume',
    pictureAlt: 'A magnifying glass moving down a resume',
  },
];

export const SKILLS: SkillGroup[] = [
  { title: 'Languages', skills: 'Java, Python, TypeScript, JavaScript, Go' },
  { title: 'Backend', skills: 'Node.js, NestJS, Express, Spring Boot, GraphQL, gRPC' },
  { title: 'Data', skills: 'PostgreSQL, MySQL, MongoDB, DynamoDB, Cassandra, Elasticsearch, Redis' },
  { title: 'Infrastructure', skills: 'Kafka, RabbitMQ, Docker, Kubernetes, GitHub Actions' },
  { title: 'Cloud', skills: 'AWS (Lambda, SQS, S3, EKS), Azure Service Bus, Google Cloud (Vertex AI, Cloud Run)' },
  { title: 'AI', skills: 'RAG, LangChain, FAISS, Gemini, PyTorch, TensorFlow, scikit-learn, OpenCV' },
];
