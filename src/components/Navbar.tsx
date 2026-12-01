const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Photos', href: '#photos' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-edge bg-canvas/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
        <a href="#top" className="font-display text-base font-semibold tracking-tight">
          Jake Schmitz
        </a>
        <div className="flex items-center gap-6 text-sm text-ink-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`transition-colors hover:text-ink ${
                link.href === '#contact' ? '' : 'hidden sm:inline'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
