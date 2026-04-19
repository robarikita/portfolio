export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A modern developer portfolio built with Next.js and Tailwind CSS. Features responsive design and dark mode.",
      tech: ["Next.js", "TypeScript", "Tailwind"],
      github: "https://github.com/robarikita/portfolio",
      live: "https://portfolio-rho-two-z1lroc87uc.vercel.app/",
    },
    {
      title: "E-Commerce Platform",
      description: "Full-stack online store with cart functionality, user authentication, and Stripe payment integration.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "#",
      live: "#",
    },
    {
      title: "AI Chat Application",
      description: "Real-time chat app powered by OpenAI API. Features conversation history and custom prompts.",
      tech: ["Next.js", "OpenAI", "WebSockets", "PostgreSQL"],
      github: "#",
      live: "#",
    },

  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-200 dark:border-gray-700"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {project.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                  target="_blank"
                >
                  GitHub →
                </a>
                <a
                  href={project.live}
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                  target="_blank"
                >
                  Live Demo →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}