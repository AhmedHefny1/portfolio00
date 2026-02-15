import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LinkedInIcon, GitHubIcon } from '../components/SocialIcons'

const contactInfo = [
  { label: 'Phone', value: '01091841380', href: 'tel:+201091841380', icon: '📞' },
  { label: 'Email', value: 'ahmedmohammmed875@gmail.com', href: 'mailto:ahmedmohammmed875@gmail.com', icon: '✉️' },
  { label: 'Address', value: 'Cairo', href: null, icon: '📍' },
]

const socialLinks = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/ahmed-mohamed-433b71379?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', Icon: LinkedInIcon },
  { name: 'GitHub', url: 'https://github.com/AhmedHefny1', Icon: GitHubIcon },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="section-container">
      <h2 className="page-title">Contact Me</h2>
      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Contact info & social */}
        <div className="space-y-8 animate-slide-up">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              {contactInfo.map(({ label, value, href, icon }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="text-2xl">{icon}</span>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="font-medium text-slate-800 dark:text-slate-200">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">
              Connect Online
            </h3>
            <div className="flex gap-4">
              {socialLinks.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-indigo-500 hover:text-white dark:hover:bg-indigo-500 transition-colors"
                  aria-label={name}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Contact form */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">
              Send a Message
            </h3>
            {submitted ? (
              <div className="py-8 text-center">
                <p className="text-green-600 dark:text-green-400 font-medium">
                  Thank you! Your message has been sent.
                </p>
                <Link
                  to="/thank-you"
                  className="inline-block mt-4 text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Continue to Thank You page →
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
