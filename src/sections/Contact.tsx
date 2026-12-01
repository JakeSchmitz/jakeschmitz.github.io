import { useState } from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

const EMAIL = 'jake.schmitz101@gmail.com'

const links = [
  { icon: FaEnvelope, label: 'Email', href: `mailto:${EMAIL}` },
  { icon: FaGithub, label: 'GitHub', href: 'https://github.com/JakeSchmitz' },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jacob-schmitz-17564763/',
  },
]

const Contact = () => {
  const [name, setName] = useState('')
  const [project, setProject] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = name ? `Project request from ${name}` : 'Project request'
    const body = project
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contact" className="scroll-mt-16 border-t border-edge">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-ink-2">Contact</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Have a project in mind?
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-ink-2">
          I take on select consulting and app projects. Tell me what you want to build and
          I'll get back to you — or just say hi about engineering, on-device ML, or where the
          warblers are this week.
        </p>
        <form onSubmit={handleSubmit} className="mt-8 max-w-xl space-y-4">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
              Your name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              className="w-full rounded-lg border border-edge bg-surface px-4 py-2.5 text-ink outline-none transition-colors placeholder:text-ink-2/60 focus:border-ink"
              placeholder="Ada Lovelace"
            />
          </div>
          <div>
            <label htmlFor="contact-project" className="mb-1.5 block text-sm font-medium">
              What do you want to build?
            </label>
            <textarea
              id="contact-project"
              value={project}
              onChange={(e) => setProject(e.target.value)}
              rows={5}
              required
              className="w-full resize-y rounded-lg border border-edge bg-surface px-4 py-2.5 text-ink outline-none transition-colors placeholder:text-ink-2/60 focus:border-ink"
              placeholder="A rough idea is plenty — what it does, who it's for, and any timeline."
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-80"
            >
              Send request
            </button>
            <p className="text-sm text-ink-2">Opens your email app, addressed to me.</p>
          </div>
        </form>
        <div className="mt-10 flex gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={link.label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-edge bg-surface text-lg text-ink-2 transition-colors hover:border-ink hover:text-ink"
            >
              <link.icon aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact
