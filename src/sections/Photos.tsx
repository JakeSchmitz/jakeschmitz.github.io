const photos = [
  { src: '/Fave.jpg', alt: 'A personal favorite wildlife moment' },
  { src: '/Sparrow.jpg', alt: 'Sparrow in the brush' },
  { src: '/CheetahYawn.jpg', alt: 'Cheetah mid-yawn' },
  { src: '/sleepyseal.jpg', alt: 'Sleepy seal on the rocks' },
  { src: '/Butterfly.jpg', alt: 'Butterfly close-up' },
]

const Photos = () => {
  return (
    <section id="photos" className="scroll-mt-16 border-t border-edge">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-ink-2">Photos</p>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">
          The other half of the birding habit. Shot in the field, mostly while standing very
          still.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {photos.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="aspect-square w-full rounded-lg object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Photos
