import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Work from './sections/Work'
import About from './sections/About'
import Photos from './sections/Photos'
import Contact from './sections/Contact'

function App() {
  return (
    <div className="min-h-screen bg-canvas font-sans text-ink">
      <Navbar />
      <main>
        <Hero />
        <Work />
        <About />
        <Photos />
        <Contact />
      </main>
      <footer className="border-t border-edge">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-6 py-8 text-sm text-ink-2">
          <span>© 2026 Jake Schmitz</span>
          <a href="/godwit/privacy.html" className="underline-offset-4 hover:text-ink hover:underline">
            Godwit privacy policy
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
