import { HiMiniHeart } from "react-icons/hi2"

export const GallerySection = ({ gallery = [] }) => {
  return (
    <section className="bg-gradient-to-b from-polli-cream to-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-polli-stone">Galeria</p>
            <h2 className="font-display text-3xl text-polli-teal">Momentos del jardin</h2>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-polli-leaf/15 px-3 py-2 text-xs font-semibold text-polli-teal shadow-sm">
            <HiMiniHeart className="h-4 w-4" />
            Comunidad y voluntariado
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {gallery.map((item, idx) => (
            <figure
              key={`${item.alt}-${idx}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-polli-stone/20 bg-white shadow-md shadow-black/10"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/60 via-black/20 to-transparent px-4 py-3 text-xs font-semibold text-white opacity-0 transition duration-300 group-hover:opacity-100">
                <span>{item.alt}</span>
                <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] uppercase tracking-wide">Vivo</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
