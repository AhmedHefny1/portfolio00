const universityLogo = '/images/logo.png'

const education = [
  {
    degree: "Bachelor's Degree in Computer Science",
    institution: 'Ain Shams University',
    year: '2023 – 2027',
    description: 'Studying Computer Science with focus on Data Analysis, Programming, and Analytics.',
  },
]

export default function Education() {
  return (
    <section className="section-container">
      <h2 className="page-title">Education</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
        {education.map((item, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow animate-slide-up"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              {item.degree}
            </h3>
            <div className="flex flex-wrap items-center gap-3 mt-1">
              <img
                src={universityLogo}
                alt=""
                className="h-8 w-auto max-w-[120px] sm:h-10 sm:max-w-[140px] object-contain opacity-90 dark:opacity-95"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
              <p className="text-indigo-600 dark:text-indigo-400 font-medium">
                {item.institution}
              </p>
            </div>
            <p className="text-slate-500 dark:text-slate-500 text-sm mt-1">
              {item.year}
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-3">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
