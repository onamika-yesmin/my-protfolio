import Navbar from './components/Navbar'
import GlobalBackground from './components/GlobalBackground'
import Banner from './components/Banner'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Education from './components/sections/Education'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="relative min-h-screen w-full min-w-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white">
      <GlobalBackground />
      <Navbar />
      <Banner />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
