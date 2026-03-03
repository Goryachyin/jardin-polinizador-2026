const isVideoSource = (src = "") => /\.(mp4|webm|ogg)(\?.*)?$/i.test(src) || /\/video\//i.test(src)

export const HeroSection = ({ stats = [], gallery = [], backgroundSrc = "", backgroundType = "auto" }) => {
    const fallbackSrc = backgroundSrc || gallery[0]?.src || ""
    const isVideo = backgroundType === "video" || (backgroundType === "auto" && isVideoSource(fallbackSrc))

    return (
        <section className="relative isolate overflow-hidden">
            {fallbackSrc ? (
                isVideo ? (
                    <video
                        className="absolute inset-0 -z-20 h-full w-full object-cover"
                        src={fallbackSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                    />
                ) : (
                    <img
                        className="absolute inset-0 -z-20 h-full w-full object-cover"
                        src={fallbackSrc}
                        alt="Fondo del jardín polinizador"
                        loading="lazy"
                    />
                )
            ) : (
                <div className="absolute inset-0 -z-20 bg-gradient-to-b from-white via-[#f3f7ef] to-white" aria-hidden="true" />
            )}

            <div className="absolute inset-0 -z-10 bg-polli-teal/55" aria-hidden="true" />

            <div className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-6 py-20 text-center text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/85"></p>
                <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">Jardín Polinizador</h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                    Un oasis vivo que une ciencia, bienestar y comunidad. Corredores de floración, refugios y agua crean un
                    microclima fresco donde los polinizadores prosperan.
                </p>

                {stats.length > 0 && (
                    <div className="mt-8 grid w-full max-w-3xl grid-cols-1 gap-4 rounded-2xl border border-white/30 bg-white/10 p-4 backdrop-blur sm:grid-cols-3">
                        {stats.map((item) => (
                            <div key={item.label} className="space-y-1">
                                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/80">{item.label}</p>
                                <p className="font-display text-2xl text-white">{item.value}</p>
                                <p className="text-xs text-white/75">{item.hint}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}
