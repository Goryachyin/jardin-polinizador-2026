const toneClasses = {
  blue: "bg-polli-teal/10 text-polli-teal",
  gray: "bg-polli-stone/20 text-polli-stone",
  silver: "bg-polli-leaf/20 text-polli-forest",
  black: "bg-polli-charcoal/10 text-polli-charcoal",
}

export const Card = ({ title, description, img, tag, tone = "blue" }) => {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-polli-stone/30 bg-white p-6 shadow-lg shadow-black/5">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-polli-leaf/25 blur-2xl"
          aria-hidden="true"
        />
        {tag && (
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${toneClasses[tone] ?? toneClasses.blue}`}
          >
            {tag}
          </span>
        )}
        <h3 className="font-display mt-4 text-xl text-polli-teal">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-polli-charcoal/80">{description}</p>
        {img ? (
          <img className="mt-5 h-24 w-full rounded-xl object-cover" src={img} alt={title} />
        ) : (
          <div className="mt-5 h-24 w-full rounded-xl border border-dashed border-polli-stone/40 bg-polli-cream/80" />
        )}
    </article>
  )
}
