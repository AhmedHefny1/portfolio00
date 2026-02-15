import { Link } from 'react-router-dom'

export default function ThankYou() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="max-w-lg mx-auto animate-fade-in">
        <div className="text-6xl mb-6">🙏</div>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
          Thank You for Visiting My Portfolio!
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          I appreciate you taking the time to explore my work. If you’d like to connect or discuss opportunities, feel free to reach out.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/contact"
            className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors"
          >
            Contact Me Again
          </Link>
          <Link
            to="/"
            className="px-6 py-3 rounded-xl border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}
