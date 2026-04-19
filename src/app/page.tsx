import Image from "next/image";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <main id="home" className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center">

          {/* Profile Image */}
          <div className="mb-8 flex justify-center">
            <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white dark:border-gray-700 shadow-xl">
              <Image
                src="/profile.jpg"
                alt="Roba Rikita"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Name and Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white animate-fade-in">
            Roba Rikita
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-600 dark:text-gray-300">
            Full Stack Developer
          </p>
          <p className="mt-2 text-lg text-gray-500 dark:text-gray-400">
            I build scalable web applications with React and Node.js
          </p>

          {/* Location Badge - Optional */}
          <div className="mt-4 flex justify-center">
            <span className="inline-flex items-center px-4 py-1 rounded-full text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              📍 Addis Ababa, Ethiopia
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#projects"
              className="rounded-lg bg-blue-600 px-8 py-3 text-white font-medium hover:bg-blue-700 transition-all hover:scale-105 shadow-md hover:shadow-lg"
            >
              🚀 View My Work
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-gray-300 dark:border-gray-600 px-8 py-3 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all hover:scale-105"
            >
              💬 Get In Touch
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border-2 border-blue-600 dark:border-blue-400 px-8 py-3 text-blue-600 dark:text-blue-400 font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all hover:scale-105"
            >
              📄 Download Resume
            </a>
          </div>

          {/* Quick Stats - Optional but impressive */}
          <div className="mt-12 grid grid-cols-3 gap-4 max-w-md mx-auto">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">1+</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Projects</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">5+</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Technologies</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">Open</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">To Work</p>
            </div>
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