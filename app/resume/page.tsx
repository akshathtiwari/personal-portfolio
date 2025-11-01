import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "View my resume and professional experience as a Software Engineer specializing in Machine Learning and Large Language Models.",
};

export default function ResumePage() {
  const experience = [
    {
      company: "Tech Company",
      role: "Senior Software Engineer - ML",
      period: "2022 - Present",
      description: [
        "Developed and deployed production ML systems serving millions of users",
        "Built LLM-powered applications using transformer architectures",
        "Led team of ML engineers in model development and optimization",
        "Implemented MLOps pipelines for automated training and deployment",
      ],
    },
    {
      company: "AI Startup",
      role: "Machine Learning Engineer",
      period: "2020 - 2022",
      description: [
        "Designed and trained deep learning models for NLP tasks",
        "Fine-tuned large language models for domain-specific applications",
        "Optimized model performance for production environments",
        "Collaborated with research team on model architecture improvements",
      ],
    },
    {
      company: "Software Company",
      role: "Software Engineer",
      period: "2018 - 2020",
      description: [
        "Developed scalable backend systems using Python and microservices",
        "Implemented machine learning features for product recommendations",
        "Built data processing pipelines for large-scale datasets",
      ],
    },
  ];

  const education = [
    {
      degree: "Master of Science in Computer Science",
      institution: "University Name",
      period: "2016 - 2018",
      focus: "Specialization in Machine Learning and AI",
    },
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "University Name",
      period: "2012 - 2016",
      focus: "Focus on Algorithms and Data Structures",
    },
  ];

  const certifications = [
    "Deep Learning Specialization (Coursera)",
    "Machine Learning Engineer (Google Cloud)",
    "NLP with Deep Learning (Stanford)",
  ];

  return (
    <div className="bg-white dark:bg-black">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Resume
          </h1>
          <a
            href="/resume.pdf"
            download
            className="rounded-md bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            Download PDF
          </a>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="mb-6 text-2xl font-semibold text-gray-900 dark:text-white">
              Professional Experience
            </h2>
            <div className="space-y-8">
              {experience.map((exp, index) => (
                <div key={index} className="border-l-2 border-blue-600 pl-6">
                  <div className="mb-2">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="text-lg text-gray-700 dark:text-gray-300">
                      {exp.company}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {exp.period}
                    </p>
                  </div>
                  <ul className="mt-4 space-y-2 text-gray-600 dark:text-gray-400">
                    {exp.description.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <span className="mr-2 text-blue-600">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-semibold text-gray-900 dark:text-white">
              Education
            </h2>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="border-l-2 border-blue-600 pl-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-lg text-gray-700 dark:text-gray-300">
                    {edu.institution}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {edu.period}
                  </p>
                  {edu.focus && (
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                      {edu.focus}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-semibold text-gray-900 dark:text-white">
              Technical Skills
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-3 font-medium text-gray-900 dark:text-white">
                  Machine Learning
                </h3>
                <ul className="space-y-1 text-gray-600 dark:text-gray-400">
                  <li>• Deep Learning & Neural Networks</li>
                  <li>• Natural Language Processing</li>
                  <li>• Computer Vision</li>
                  <li>• Reinforcement Learning</li>
                  <li>• Model Optimization & Deployment</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-3 font-medium text-gray-900 dark:text-white">
                  Large Language Models
                </h3>
                <ul className="space-y-1 text-gray-600 dark:text-gray-400">
                  <li>• Transformer Architecture</li>
                  <li>• Fine-tuning & Transfer Learning</li>
                  <li>• Prompt Engineering</li>
                  <li>• RAG Systems</li>
                  <li>• LLM Applications Development</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-3 font-medium text-gray-900 dark:text-white">
                  Programming Languages
                </h3>
                <ul className="space-y-1 text-gray-600 dark:text-gray-400">
                  <li>• Python (Advanced)</li>
                  <li>• JavaScript/TypeScript</li>
                  <li>• SQL</li>
                  <li>• Bash/Shell Scripting</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-3 font-medium text-gray-900 dark:text-white">
                  Frameworks & Tools
                </h3>
                <ul className="space-y-1 text-gray-600 dark:text-gray-400">
                  <li>• PyTorch, TensorFlow</li>
                  <li>• Hugging Face Transformers</li>
                  <li>• Docker, Kubernetes</li>
                  <li>• React, Next.js</li>
                  <li>• Git, CI/CD</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-semibold text-gray-900 dark:text-white">
              Certifications
            </h2>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              {certifications.map((cert, index) => (
                <li key={index} className="flex items-start">
                  <span className="mr-2 text-blue-600">•</span>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/"
            className="text-blue-600 transition-colors hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

