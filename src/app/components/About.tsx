export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
          About Me
        </h2>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700 shadow-md">
          <div className="space-y-4 text-gray-600 dark:text-gray-300">
            <p className="text-lg leading-relaxed">
              👋 Hi, I&apos;m <span className="font-semibold text-gray-900 dark:text-white">Roba Rikita</span>,
              a passionate Full Stack Developer with a focus on building clean,
              scalable web applications.
            </p>

            <p className="leading-relaxed">
              I specialize in the <span className="font-semibold text-gray-900 dark:text-white">MERN stack</span> and
              modern <span className="font-semibold text-gray-900 dark:text-white">Next.js</span> applications.
              My journey into development started with a curiosity about how websites work,
              and evolved into a career path where I love solving real-world problems through code.
            </p>

            <p className="leading-relaxed">
              Currently, I&apos;m focused on building responsive, accessible web applications
              and continuously expanding my skills in cloud technologies and AI integration.
            </p>

            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                What I&apos;m Looking For
              </h3>
              <p className="leading-relaxed">
                I&apos;m actively seeking <span className="font-semibold text-blue-600 dark:text-blue-400">Junior Full Stack Developer</span> or
                <span className="font-semibold text-blue-600 dark:text-blue-400"> Frontend Developer</span> roles
                where I can contribute to meaningful projects and grow alongside experienced developers.
              </p>
            </div>

            <div className="flex justify-center pt-4">
              <a
                href="#contact"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Get In Touch →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}