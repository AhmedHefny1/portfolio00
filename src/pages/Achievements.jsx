import { useState } from 'react'

const achievements = [
  {
    title: "Summer Training '25 – Data Science Program",
    issuer: 'Support ASU',
    description: 'Successfully completed the Data Science Program, demonstrating dedication, commitment, and growth throughout the training journey.',
    image: '/images/achievements/certificate-datascience-2025.png',
    year: '2025',
  },
]

export default function Achievements() {
  const [selected, setSelected] = useState(0)

  return (
    <section className="section-container">
      <h2 className="page-title">Achievements</h2>

      {/* Grid layout for larger screens */}
      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {achievements.map((item, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition-shadow animate-slide-up"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-700">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-contain p-2"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400&h=280&fit=crop'
                }}
              />
            </div>
            <div className="p-5">
              <h3 className="font-bold text-slate-800 dark:text-slate-100">
                {item.title}
              </h3>
              <p className="text-sm text-indigo-600 dark:text-indigo-400 mt-1">
                {item.issuer} · {item.year}
              </p>
              <p className="text-slate-600 dark:text-slate-400 text-sm mt-2">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel for mobile */}
      <div className="sm:hidden space-y-4">
        <div className="rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-700">
            <img
              src={achievements[selected].image}
              alt={achievements[selected].title}
              className="w-full h-full object-contain p-2"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400&h=280&fit=crop'
              }}
            />
          </div>
          <div className="p-5">
            <h3 className="font-bold text-slate-800 dark:text-slate-100">
              {achievements[selected].title}
            </h3>
            <p className="text-sm text-indigo-600 dark:text-indigo-400 mt-1">
              {achievements[selected].issuer} · {achievements[selected].year}
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-2">
              {achievements[selected].description}
            </p>
          </div>
        </div>
        <div className="flex justify-center gap-2">
          {achievements.map((_, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                i === selected
                  ? 'bg-indigo-600 dark:bg-indigo-400'
                  : 'bg-slate-300 dark:bg-slate-600'
              }`}
              aria-label={`View certificate ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
