export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "llm-chatbot",
    title: "LLM-Powered Chatbot",
    description: "Advanced conversational AI chatbot using large language models with context awareness and memory.",
    longDescription: "Built a sophisticated chatbot system leveraging transformer-based language models. Implemented context management, conversation history, and dynamic response generation. Features include sentiment analysis, multi-turn conversations, and API integrations.",
    technologies: ["Python", "PyTorch", "Transformers", "FastAPI", "React"],
    githubUrl: "https://github.com/example/llm-chatbot",
    liveUrl: "https://example.com/chatbot",
    featured: true,
  },
  {
    slug: "ml-prediction-system",
    title: "Machine Learning Prediction System",
    description: "Production-ready ML system for predictive analytics with automated training pipelines.",
    longDescription: "Developed end-to-end machine learning system with automated data preprocessing, feature engineering, model training, and deployment. Implemented A/B testing framework and monitoring dashboards for model performance.",
    technologies: ["Python", "Scikit-learn", "XGBoost", "TensorFlow", "Docker", "Kubernetes"],
    githubUrl: "https://github.com/example/ml-prediction",
    featured: true,
  },
  {
    slug: "nlp-text-analysis",
    title: "NLP Text Analysis Platform",
    description: "Natural language processing platform for text classification, sentiment analysis, and entity extraction.",
    longDescription: "Created a comprehensive NLP platform supporting multiple text analysis tasks including named entity recognition, topic modeling, and text summarization. Built RESTful APIs and integrated with various data sources.",
    technologies: ["Python", "spaCy", "NLTK", "BERT", "Flask", "PostgreSQL"],
    githubUrl: "https://github.com/example/nlp-platform",
    featured: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

