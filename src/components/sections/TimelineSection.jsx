import { useEffect, useRef, useState } from "react"

const isVideoSource = (src = "") => /\.(mp4|webm|ogg)(\?.*)?$/i.test(src) || /\/video\//i.test(src)
const isActivityMetric = (label = "") => /actividad/i.test(label)

export const TimelineSection = ({ timeline = [] }) => {
  const itemRefs = useRef([])
  const [visibleItems, setVisibleItems] = useState({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = Number(entry.target.getAttribute("data-timeline-index"))
          setVisibleItems((prev) => ({ ...prev, [index]: true }))
        })
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    )

    itemRefs.current.forEach((node) => {
      if (node) observer.observe(node)
    })

    return () => observer.disconnect()
  }, [timeline.length])

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="max-w-3xl space-y-4 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-polli-stone">Linea de tiempo documental</p>
        <h2 className="font-display text-3xl text-polli-teal">Evolución del jardín y sus indicadores</h2>
        <p className="text-sm leading-relaxed text-polli-charcoal/80">
          
        </p>
      </div>

      <div className="relative pl-8 sm:pl-10">
        <div className="pointer-events-none absolute left-3 top-0 h-full w-px bg-gradient-to-b from-polli-teal/50 via-polli-leaf/40 to-polli-stone/30 sm:left-4" aria-hidden="true" />

        <div className="space-y-6">
          {timeline.map((item, index) => {
            const metrics = item.metrics ?? []
            const isVisible = Boolean(visibleItems[index])
            const mediaSrc = item.media?.src
            const mediaAlt = item.media?.alt || item.title
            const mediaIsVideo = item.media?.type === "video" || isVideoSource(mediaSrc)

            return (
              <article
                key={item.title}
                ref={(element) => {
                  itemRefs.current[index] = element
                }}
                data-timeline-index={index}
                className={`relative rounded-2xl border border-polli-stone/25 bg-white/95 p-5 shadow-lg shadow-black/5 transition-all duration-700 ease-out md:p-6 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <span className="absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 border-polli-cream bg-polli-teal text-xs font-semibold text-white shadow sm:-left-10">
                  {index + 1}
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  <p className="rounded-full bg-polli-teal/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-polli-teal">
                    {item.period}
                  </p>
                  <h3 className="font-doc text-xl text-polli-teal">{item.title}</h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-polli-charcoal/80">{item.detail}</p>

                {metrics.length > 0 && (
                  <div className="mt-4 grid gap-2 sm:grid-cols-3">
                    {metrics.map((metric) => (
                      <div key={metric.label} className="rounded-xl bg-polli-cream px-3 py-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-polli-stone">{metric.label}</p>
                        <div className="mt-1 flex items-center gap-2">
                          <p className="text-sm font-semibold text-polli-charcoal">{metric.value}</p>
                          {isActivityMetric(metric.label) && (
                            <span className="inline-flex items-end gap-0.5" aria-hidden="true">
                              <span className="h-2 w-1 rounded-sm bg-polli-amber/80" />
                              <span className="h-3 w-1 rounded-sm bg-polli-amber" />
                              <span className="h-1.5 w-1 rounded-sm bg-polli-amber/70" />
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {mediaSrc && (
                  <div className="group/media relative mt-4 overflow-hidden rounded-xl border border-polli-stone/20 bg-polli-cream/50">
                    {mediaIsVideo ? (
                      <video
                        className="h-52 w-full object-cover saturate-90 contrast-105 brightness-95"
                        src={mediaSrc}
                        controls
                        muted
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <img
                        className="h-52 w-full object-cover saturate-90 contrast-105 brightness-95 transition duration-300 group-hover/media:scale-[1.02]"
                        src={mediaSrc}
                        alt={mediaAlt}
                        loading="lazy"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-polli-charcoal/70 via-polli-charcoal/20 to-transparent opacity-0 transition duration-300 group-hover/media:opacity-100" />
                    {item.media?.factSheet && (
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 px-4 pb-3 pt-6 text-white opacity-0 transition duration-300 group-hover/media:translate-y-0 group-hover/media:opacity-100">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">Ficha técnica</p>
                        <p className="font-doc text-base">{item.media.factSheet.title}</p>
                        <p className="text-xs text-white/85">{item.media.factSheet.detail}</p>
                      </div>
                    )}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
