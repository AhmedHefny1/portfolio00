const skills = [
  { name: 'Excel', icon: '📊' },
  { name: 'SQL', icon: '🗄️' },
  { name: 'Python', icon: '🐍' },
  { name: 'Communication', icon: null },
  { name: 'Problem-Solving', icon: null },
  { name: 'Teamwork', icon: null },
]

export default function Skills() {
  return (
    <section className="section-container">
      <h2 className="page-title">Skills</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
        {skills.map((skill, i) => (
          <div
            key={skill.name}
            className="flex items-center gap-3 px-5 py-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow animate-slide-up"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            {skill.icon && (
              <span className="text-2xl" aria-hidden>
                {skill.icon}
              </span>
            )}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
