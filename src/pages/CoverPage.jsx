import { Link } from 'react-router-dom'

const profileImage = '/images/profile.jpg'

export default function CoverPage() {
  return (
    <section className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 py-12 text-center">
      <div className="flex flex-col items-center gap-6 sm:gap-8 animate-fade-in max-w-xl">
        {/* Profile image: circular, shadow, hover animation */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
          <img
            src={profileImage}
            alt="Ahmed Mohamed"
            className="relative w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 rounded-full object-cover shadow-xl ring-4 ring-white dark:ring-slate-800 transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              if (e.target.src.endsWith('profile.jpg')) {
                e.target.src = '/images/profile.png'
              } else {
                e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
                e.target.alt = 'Profile placeholder'
              }
            }}
          />
        </div>

        {/* Text stack: on mobile below image */}
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
            Ahmed Mohamed
          </h1>
          <p className="text-xl sm:text-2xl text-indigo-600 dark:text-indigo-400 font-medium">
            Data Analyst
          </p>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-base sm:text-lg max-w-md">
            Turning data into insights and stories that drive decisions. Passionate about analytics, visualization, and continuous learning.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center mt-4">
          <Link
            to="/about"
            className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors shadow-lg hover:shadow-xl"
          >
            Learn More
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-xl border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  )
}
