import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <main id="home" className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 pt-16">
        <div className="text-center px-4">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white sm:text-6xl animate-fade-in">
            Roba Rikita
          </h1>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
            Full Stack Developer
          </p>
          <p className="mt-2 text-lg text-gray-500 dark:text-gray-400">
            I build scalable web applications with React and Node.js
          </p>

          <div className="mt-8 flex gap-4 justify-center">
            <a
              href="#projects"
              className="rounded-lg bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700 transition-all hover:scale-105"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-gray-300 dark:border-gray-600 px-6 py-3 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all hover:scale-105"
            >
              Contact Me
            </a>
          </div>
        </div>
      </main>

      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}