import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <span className="text-xl font-bold text-gray-900 dark:text-white">
            Roba Rikita
          </span>
          <div className="flex gap-6 items-center">
            <a href="#home" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">Home</a>
            <a href="#projects" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">Projects</a>
            <a href="#contact" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">Contact</a>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}