const Hero = () => {
  return (
    <section id="top" className="mx-auto max-w-4xl px-6 pb-20 pt-20 sm:pt-28">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-ink-2">
        Engineer · Indie app builder
      </p>
      <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
        Four apps in a year.
        <br />
        Small, fast, private.
      </h1>
      <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-2">
        I'm Jake. After a decade leading engineering teams, I now build apps on my own — a
        birding companion, an art-history channel for your TV, an automated newsroom, and a
        pickleball coach. Most of it runs entirely on your device.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <a
          href="#work"
          className="rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-80"
        >
          See the work
        </a>
        <a
          href="#contact"
          className="rounded-full border border-edge bg-surface px-6 py-2.5 text-sm font-medium transition-colors hover:border-ink"
        >
          Start a project
        </a>
      </div>
    </section>
  )
}

export default Hero
