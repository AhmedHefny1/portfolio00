import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import CoverPage from './pages/CoverPage'
import AboutMe from './pages/AboutMe'
import Education from './pages/Education'
import Skills from './pages/Skills'
import Projects from './pages/Projects'
import Achievements from './pages/Achievements'
import Contact from './pages/Contact'
import ThankYou from './pages/ThankYou'

function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<CoverPage />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/education" element={<Education />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
