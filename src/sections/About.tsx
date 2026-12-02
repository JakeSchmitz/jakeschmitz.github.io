const roles = [
  {
    period: '2021 — 2026',
    org: 'Happy Returns, a UPS company',
    note: 'Director of Engineering. Led Logistics, Platform, and Infrastructure; drove the warehouse robotics program.',
    href: 'https://www.youtube.com/watch?v=etXGdhpCAK8&ab_channel=HappyReturns%2CaUPSCompany',
  },
  {
    period: '2016 — 2021',
    org: 'Vantiq',
    note: 'Senior Architect. Early employee building the platform for real-time, event-driven systems.',
    href: 'https://vantiq.com/platform/',
  },
  {
    period: '2015',
    org: 'Tufts University',
    note: 'B.S. Engineering, cum laude.',
  },
]

const About = () => {
  return (
    <section id="about" className="scroll-mt-16 border-t border-edge">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-ink-2">About</p>
        <div className="mt-6 flex items-start gap-5">
          <img
            src="/Selfie.jpg"
            alt="Jake Schmitz"
            className="h-16 w-16 rounded-full border border-edge object-cover"
          />
          <p className="max-w-2xl leading-relaxed text-ink-2">
            Over a decade of distributed systems, cloud infrastructure, and engineering
            leadership. I like building things and toiling on hard problems. Also an angel
            investor in{' '}
            <a
              href="https://www.thriftly.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline underline-offset-4 hover:opacity-70"
            >
              Thriftly
            </a>
            .
          </p>
        </div>
        <dl className="mt-10 space-y-5">
          {roles.map((role) => (
            <div key={role.org} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <dt className="text-sm text-ink-2">{role.period}</dt>
              <dd className="m-0 text-sm leading-relaxed">
                <span className="font-medium">
                  {role.href ? (
                    <a
                      href={role.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:underline"
                    >
                      {role.org}
                    </a>
                  ) : (
                    role.org
                  )}
                </span>{' '}
                <span className="text-ink-2">— {role.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default About
