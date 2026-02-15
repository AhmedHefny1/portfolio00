const tools = [
  { name: 'Excel', icon: '📊', color: 'bg-green-500/10 text-green-700 dark:text-green-400' },
  { name: 'SQL', icon: '🗄️', color: 'bg-blue-500/10 text-blue-700 dark:text-blue-400' },
  { name: 'Python', icon: '🐍', color: 'bg-amber-500/10 text-amber-700 dark:text-amber-400' },
]

export default function AboutMe() {
  return (
    <section className="section-container">
      <h2 className="page-title">About Me</h2>
      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed animate-slide-up">
          <p>
            I am a data-driven professional with a strong foundation in analytics and a passion for transforming raw data into actionable insights. My background combines technical skills in Excel, SQL, and Python with a keen eye for visualization and storytelling.
          </p>
          <p>
            I believe in the power of data to inform decisions and drive growth. Whether it's building dashboards, cleaning datasets, or conducting exploratory analysis, I focus on clarity, accuracy, and impact. I am constantly learning new tools and methods to stay current in the fast-evolving field of data analytics.
          </p>
          <p>
            My career goals are to deepen my expertise in business intelligence and machine learning, contribute to data-informed strategies, and collaborate with teams that value evidence-based decision making.
          </p>
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">Tools I Use</h3>
          <div className="flex flex-wrap gap-3">
            {tools.map(({ name, icon, color }) => (
              <span
                key={name}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-medium ${color}`}
              >
                <span className="text-xl">{icon}</span>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
