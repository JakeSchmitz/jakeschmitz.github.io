interface Project {
  index: string
  name: string
  tagline: string
  description: string
  note?: React.ReactNode
  platform: string
  status: string
  icon: string
  iconClass?: string
  link?: { label: string; href: string; external?: boolean }
}

const projects: Project[] = [
  {
    index: '01',
    name: 'Godwit',
    tagline: 'Hands-free birding, by ear.',
    description:
      'An iOS companion that identifies the birds around you from their calls — entirely on-device. Voice-log sightings without touching your phone, map your walks, export to eBird, and optionally get live IDs on AI glasses. No accounts, no tracking.',
    platform: 'iOS',
    status: 'In preview',
    icon: '/godwit-icon.png',
    note: (
      <>
        In preview until Meta allows developers to publish glasses apps. In the meantime
        it's on TestFlight —{' '}
        <a
          href="mailto:jake.schmitz101@gmail.com?subject=Godwit%20TestFlight"
          className="font-medium text-ink underline underline-offset-4 hover:opacity-70"
        >
          email me
        </a>{' '}
        for an invite.
      </>
    ),
    link: { label: 'Privacy policy', href: '/godwit/privacy.html' },
  },
  {
    index: '02',
    name: 'Art History TV',
    tagline: 'Your TV, as a guided walk through art history.',
    description:
      'An iOS app that turns a Samsung Frame TV into a rotating art-history exhibition. Pick an era or movement on your phone and curated works are pushed straight to the TV’s Art Mode, with the story behind each piece.',
    platform: 'iOS + Samsung Frame',
    status: 'In development',
    icon: '/arthistorytv-icon.png',
  },
  {
    index: '03',
    name: 'Burke News Platform',
    tagline: 'An automated newsroom for AI news.',
    description:
      'Built for Burke Data & Privacy: a platform that watches 33 sources around the clock, groups duplicate coverage into stories, ranks what matters, and emails a daily roundup. An editorial console drafts newsletters and blog posts, with every quote checked word-for-word against its primary source.',
    platform: 'Web · Cloudflare Workers',
    status: 'Live',
    icon: '/burke-mark.png',
    iconClass: 'p-3',
    link: { label: 'news.burkedataprivacy.com', href: 'https://news.burkedataprivacy.com', external: true },
  },
  {
    index: '04',
    name: 'Pickle Sense',
    tagline: 'Learn pickleball shot selection by playing.',
    description:
      'A pickleball trainer that teaches shot selection through play: short lessons on a live simulated court, instant feedback on every choice, and a rally mode to test your instincts. Progress stays on your device.',
    platform: 'iOS',
    status: 'In development',
    icon: '/picklesense-icon.png',
  },
]

const Work = () => {
  return (
    <section id="work" className="scroll-mt-16">
      <div className="mx-auto max-w-4xl px-6 pb-20 pt-16 sm:pt-24">
        <div className="mb-16 max-w-2xl">
          <p className="text-lg leading-relaxed text-ink-2 sm:text-xl">
            Engineering leader and builder. Former Director of Engineering at Happy Returns,
            a UPS company. Looking for my next full-time role.
          </p>
          <div className="mt-5 flex flex-wrap gap-5 text-sm font-medium">
            <a
              href="https://www.linkedin.com/in/jacob-schmitz-17564763/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              LinkedIn →
            </a>
            <a
              href="mailto:jake.schmitz101@gmail.com"
              className="underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              Email →
            </a>
          </div>
        </div>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          What I've been up to lately
        </h2>
        <div className="mt-12 divide-y divide-edge">
          {projects.map((project) => (
            <article key={project.name} className="grid gap-6 py-12 first:pt-0 last:pb-0 sm:grid-cols-[8rem_1fr]">
              <div className="flex items-start gap-4 sm:block">
                <p className="font-display text-sm font-medium text-ink-2">{project.index}</p>
                <p className="text-sm text-ink-2 sm:mt-2">{project.platform}</p>
                <p className="text-sm text-ink-2 sm:mt-1">{project.status}</p>
              </div>
              <div>
                <div className="flex items-center gap-4">
                  <img
                    src={project.icon}
                    alt={`${project.name} icon`}
                    loading="lazy"
                    className={`h-14 w-14 rounded-xl border border-edge bg-surface object-contain ${project.iconClass ?? ''}`}
                  />
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight">
                      {project.name}
                    </h3>
                    <p className="text-ink-2">{project.tagline}</p>
                  </div>
                </div>
                <p className="mt-5 max-w-2xl leading-relaxed text-ink-2">{project.description}</p>
                {project.note && (
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">{project.note}</p>
                )}
                {project.link && (
                  <a
                    href={project.link.href}
                    target={project.link.external ? '_blank' : undefined}
                    rel={project.link.external ? 'noopener noreferrer' : undefined}
                    className="mt-4 inline-block text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                  >
                    {project.link.label} →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
