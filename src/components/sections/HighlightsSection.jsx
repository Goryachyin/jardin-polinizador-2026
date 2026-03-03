import { useMemo, useState } from "react"

export const HighlightsSection = ({ highlights = [] }) => {
  const [activeTab, setActiveTab] = useState("impact")
  const [displayedTab, setDisplayedTab] = useState("impact")
  const [transitionTabs, setTransitionTabs] = useState(null)
  const [showIncoming, setShowIncoming] = useState(false)

  const tabs = useMemo(
    () => [
      { id: "impact", label: "Por qué importa" },
      { id: "plants", label: "Plantas nativas" },
      { id: "pollinators", label: "Polinizadores" },
    ],
    []
  )

  const contentByTab = {
    impact: {
      title: "Belleza, ciencia y bienestar",
      description:
        "La expansión urbana fragmenta hábitats y reduce polinizadores. Este jardín es un refugio vivo que conecta personas, plantas y polinizadores, demostrando que la biodiversidad puede prosperar en la ciudad y mejorar nuestro bienestar.",
    },
    plants: {
      title: "Plantas nativas",
      description:
        "Las especies nativas sostienen cadenas ecológicas locales y requieren menor mantenimiento hídrico. Su floración escalonada garantiza néctar y polen durante más meses del año.",
      stats: [
        { label: "Especies clave", value: "2" },
        { label: "Ventana floral", value: "9 meses" },
        { label: "Riego", value: "Bajo" },
      ],
      records: [
        {
          name: "Salvia mexicana",
          detail: "Alta producción de néctar para abejas nativas.",
          season: "Floración: ago-nov",
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbiBr0EJzIg0NPE9Gp-LtqJFMp2Fi_BGseO4CPdD5mGMRnImVKCIRrOA0diFZ4KUoKo2RUjgbKc5cTzpJ22OU0DnW3ILxBNNglyQFTIQ&s=10",
        },
        {
          name: "Cosmos sulphureus",
          detail: "Atracción de mariposas y sírfidos en bordes soleados.",
          season: "Floración: jun-oct",
          image: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Orange_Cosmos_sulphureus.jpg",
        },
      ],
      points: [],
    },
    pollinators: {
      title: "Polinizadores",
      description:
        "Abejas, mariposas y otros insectos son bioindicadores de salud ecosistémica. Su presencia y frecuencia de visita ayudan a medir estabilidad del microhábitat urbano.",
      stats: [
        { label: "Taxones observados", value: "26" },
        { label: "Pico de actividad", value: "09:00-12:00" },
        { label: "Muestreo", value: "Semanal" },
      ],
      records: [
        {
          name: "Abeja melífera",
          detail: "Mayor frecuencia de visita en flor compuesta.",
          season: "Actividad: primavera",
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO51b7aYsTQqJsVkdoTcDmBBSoVl2246soskstOvc1HkQ3659Fyq9dOn0ec-6Epq4kbjkV4egQ8xeKS7bbedF5Re3kVD2yNHbbDhgbaQ&s=10",
        },
        {
          name: "Mariposa monarca",
          detail: "Tránsito temporal con preferencia por asclepias.",
          season: "Actividad: otoño",
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh8B3_pk6K-NkAQZSe8-I18Eks8bF4l2JZt0UHdJ9iqZdTIycI8sWfgGt7V3uVBfwwQkpQckUOANInJYQggpq27D1ESLIhrCQn27qQHQ&s=10",
        },
      ],
      points: [],
    },
  }

  const handleTabChange = (nextTab) => {
    if (nextTab === activeTab) return
    if (transitionTabs) return
    setActiveTab(nextTab)
    setTransitionTabs({ from: displayedTab, to: nextTab })
    setShowIncoming(false)

    window.setTimeout(() => {
      setShowIncoming(true)
    }, 20)

    window.setTimeout(() => {
      setDisplayedTab(nextTab)
      setTransitionTabs(null)
      setShowIncoming(false)
    }, 320)
  }

  const renderTabPanel = (tabId) => {
    const tabContent = contentByTab[tabId]
    const isImpact = tabId === "impact"

    return (
      <>
        <div className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-polli-stone">Sección temática</p>
            <h2 className="font-display text-3xl text-polli-teal">{tabContent.title}</h2>
            <p className="mt-2 max-w-2xl text-sm text-polli-charcoal/80">{tabContent.description}</p>
          </div>
        </div>

        {isImpact ? (
          <div className="grid gap-4 md:grid-cols-3">
            {highlights.map((item) => (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-polli-stone/25 bg-polli-cream/90 p-6 shadow-lg shadow-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-polli-leaf/15 via-transparent to-polli-lavender/10 opacity-0 transition duration-300 group-hover:opacity-100" aria-hidden="true" />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-polli-teal/10 text-polli-teal">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="relative mt-4 font-display text-xl text-polli-teal">{item.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-polli-charcoal/80">{item.text}</p>
              </article>
            ))}
          </div>
        ) : (
          <article className="rounded-2xl border border-polli-stone/25 bg-white p-6 shadow-lg shadow-black/5">
            <h3 className="font-display text-xl text-polli-teal">{tabContent.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-polli-charcoal/80">{tabContent.description}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {(tabContent.stats ?? []).map((stat) => (
                <div key={stat.label} className="rounded-xl border border-polli-stone/20 bg-polli-cream px-3 py-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-polli-stone">{stat.label}</p>
                  <p className="mt-1 font-display text-lg text-polli-teal">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {(tabContent.records ?? []).map((record) => (
                <article key={record.name} className="rounded-xl border border-polli-stone/20 bg-white px-4 py-3">
                  {record.image && (
                    <img
                      src={record.image}
                      alt={record.name}
                      className="mb-3 h-28 w-full rounded-lg object-cover"
                      loading="lazy"
                    />
                  )}
                  <p className="font-display text-base text-polli-teal">{record.name}</p>
                  <p className="mt-1 text-sm text-polli-charcoal/80">{record.detail}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-polli-stone">{record.season}</p>
                </article>
              ))}
            </div>

            <ul className="mt-4 grid gap-2 text-sm text-polli-charcoal/85 sm:grid-cols-3">
              {(tabContent.points ?? []).map((point) => (
                <li key={point} className="rounded-xl bg-polli-cream px-3 py-2">
                  {point}
                </li>
              ))}
            </ul>
          </article>
        )}
      </>
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-6 pt-8 pb-12 sm:pt-10">
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                isActive
                  ? "border-polli-teal bg-polli-teal text-white"
                  : "border-polli-stone/35 bg-white text-polli-teal hover:bg-polli-teal/5"
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {transitionTabs ? (
        <div className="relative">
          <div
            className={`transition-all duration-300 ${
              showIncoming ? "translate-y-1 opacity-0" : "translate-y-0 opacity-100"
            }`}
          >
            {renderTabPanel(transitionTabs.from)}
          </div>
          <div
            className={`absolute inset-0 transition-all duration-300 ${
              showIncoming ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
            }`}
          >
            {renderTabPanel(transitionTabs.to)}
          </div>
        </div>
      ) : (
        renderTabPanel(displayedTab)
      )}
    </section>
  )
}
