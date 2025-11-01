import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Software Engineer specializing in Machine Learning and Large Language Models. Learn about my expertise, skills, and background.",
};

export default function AboutPage() {
  const skills = {
    "Machine Learning": [
      "Deep Learning",
      "Neural Networks",
      "Computer Vision",
      "Natural Language Processing",
      "Reinforcement Learning",
    ],
    "Large Language Models": [
      "Transformer Architecture",
      "Fine-tuning",
      "Prompt Engineering",
      "LLM Applications",
      "RAG Systems",
    ],
    "Programming & Tools": [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Hugging Face",
      "Docker",
      "Kubernetes",
      "React",
      "Next.js",
    ],
  };

  return (
    <div className="bg-white dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Software Engineer
            </h1>
            <p className="mt-3 text-xl text-gray-600 dark:text-gray-400">
              Machine Learning & Large Language Models
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-400">
              Passionate about building intelligent systems that understand and
              generate human language. Specializing in machine learning,
              deep learning, and large language model applications.
            </p>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Professional Summary
            </h2>
            <div className="mt-6 space-y-4 text-gray-600 dark:text-gray-400">
              <p>
                I am a Software Engineer with deep expertise in Machine Learning
                and Large Language Models. My work focuses on developing
                intelligent systems that leverage cutting-edge AI technologies to
                solve complex problems.
              </p>
              <p>
                With hands-on experience in building production-ready ML systems,
                fine-tuning language models, and creating LLM-powered
                applications, I bring a unique combination of technical skills
                and practical knowledge to every project.
              </p>
              <p>
                I am passionate about staying current with the latest
                developments in AI research and applying these innovations to
                create impactful solutions.
              </p>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Skills & Expertise
            </h2>
            <div className="mt-6 space-y-8">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    {category}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Get In Touch
            </h2>
            <div className="mt-6 space-y-4 text-gray-600 dark:text-gray-400">
              <p>
                I am always interested in discussing new opportunities, research
                collaborations, or interesting problems in ML and LLMs.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:contact@example.com"
                  className="rounded-md bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  Email Me
                </a>
                <Link
                  href="/resume"
                  className="rounded-md border border-gray-300 bg-white px-6 py-3 text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-black dark:text-gray-300 dark:hover:bg-gray-900"
                >
                  View Resume
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
