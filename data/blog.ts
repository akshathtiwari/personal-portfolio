export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  publishDate: string;
  category: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "understanding-llm-architecture",
    title: "Understanding Large Language Model Architecture",
    excerpt: "Deep dive into transformer architecture, attention mechanisms, and how modern LLMs process and generate text.",
    content: `# Understanding Large Language Model Architecture

Large Language Models (LLMs) have revolutionized natural language processing. This article explores the fundamental architecture behind these models.

## Transformer Architecture

The transformer architecture, introduced in "Attention Is All You Need," forms the backbone of modern LLMs. It relies on self-attention mechanisms to process sequences.

### Key Components

1. **Self-Attention**: Allows the model to weigh the importance of different words in a sequence
2. **Feed-Forward Networks**: Process the attended information
3. **Layer Normalization**: Stabilizes training
4. **Residual Connections**: Helps with gradient flow

## Attention Mechanisms

Attention mechanisms enable models to focus on relevant parts of the input when generating output. Multi-head attention allows capturing different types of relationships.

## Recent Developments

Recent models like GPT-4, Claude, and others have pushed the boundaries of what's possible with language models, achieving human-level performance in many tasks.`,
    publishDate: "2024-01-15",
    category: "Machine Learning",
    tags: ["LLMs", "Transformers", "Deep Learning", "NLP"],
  },
  {
    slug: "fine-tuning-llms-guide",
    title: "A Practical Guide to Fine-Tuning LLMs",
    excerpt: "Step-by-step guide on fine-tuning large language models for specific tasks, including best practices and common pitfalls.",
    content: `# A Practical Guide to Fine-Tuning LLMs

Fine-tuning allows you to adapt pre-trained language models to your specific use case. This guide covers the essential techniques.

## Why Fine-Tune?

Pre-trained models are general-purpose, but fine-tuning can:
- Improve performance on domain-specific tasks
- Adapt to your data distribution
- Reduce prompt engineering needs

## Methods

### Full Fine-Tuning
Training all model parameters, computationally expensive but most flexible.

### Parameter-Efficient Fine-Tuning (PEFT)
Methods like LoRA, QLoRA that train only a small subset of parameters.

## Best Practices

1. Start with a good base model
2. Use appropriate learning rates
3. Monitor for overfitting
4. Validate on held-out data

## Common Pitfalls

- Overfitting to training data
- Catastrophic forgetting
- Insufficient data
- Wrong hyperparameters`,
    publishDate: "2024-02-20",
    category: "Machine Learning",
    tags: ["Fine-Tuning", "LLMs", "Transfer Learning"],
  },
  {
    slug: "mlops-best-practices",
    title: "MLOps Best Practices for Production ML Systems",
    excerpt: "Essential practices for deploying and maintaining machine learning models in production environments.",
    content: `# MLOps Best Practices for Production ML Systems

Building ML models is only half the battle. Deploying and maintaining them requires careful planning and robust practices.

## Version Control

Version everything:
- Model artifacts
- Training code
- Data versions
- Hyperparameters

## Monitoring

Key metrics to track:
- Model performance
- Prediction latency
- Data drift
- Model drift

## CI/CD for ML

Implement continuous integration and deployment pipelines specifically designed for ML workflows.

## Model Registry

Maintain a centralized registry of trained models with metadata, lineage, and performance metrics.

## Testing

- Unit tests for data preprocessing
- Integration tests for pipelines
- Performance tests for latency
- A/B tests for model comparison`,
    publishDate: "2024-03-10",
    category: "DevOps",
    tags: ["MLOps", "Deployment", "Best Practices"],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts.sort((a, b) => 
    new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );
}

