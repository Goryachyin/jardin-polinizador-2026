import { CardsContainer } from "../cards/CardsContainer"

export const StationsSection = () => {
  return (
    <section className="relative overflow-hidden bg-polli-cream">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-polli-teal/10 via-transparent to-transparent" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-6 pb-14 pt-10">
        <div className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-polli-stone">Recorrido</p>
            <h2 className="font-display text-3xl text-polli-teal">Estaciones vivas del jardin</h2>
            <p className="mt-2 max-w-2xl text-sm text-polli-charcoal/80">Explora cada punto clave. Las tarjetas responden al tacto y conservan contraste para moviles.</p>
          </div>
          <span className="rounded-full border border-polli-stone/40 px-4 py-2 text-xs font-semibold text-polli-teal">Ruta guiada en 4 paradas</span>
        </div>

        <CardsContainer />
      </div>
    </section>
  )
}
