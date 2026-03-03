import { HiMiniGlobeAmericas, HiMiniSparkles, HiOutlineSun } from "react-icons/hi2"
import { GallerySection } from "./components/sections/GallerySection"
import { HeroSection } from "./components/sections/HeroSection"
import { HighlightsSection } from "./components/sections/HighlightsSection"
import { StationsSection } from "./components/sections/StationsSection"
import { TimelineSection } from "./components/sections/TimelineSection"

const stats = [
  { label: "Especies nativas", value: "48", hint: "registradas en 2025" },
  { label: "Área viva", value: "1.2 ha", hint: "bajo restauración" },
  { label: "Visitantes", value: "15k", hint: "estudiantes y comunidad" },
]

const highlights = [
  {
    icon: HiMiniSparkles,
    title: "Restauración de microhábitats",
    text: "Zonas de floración, refugios y agua que crean un microclima fresco y diverso para polinizadores urbanos.",
  },
  {
    icon: HiMiniGlobeAmericas,
    title: "Disponibilidad de recursos florales",
    text: "Corredores de plantas nativas que ofrecen néctar y polen durante todo el año, apoyando la biodiversidad local.",
  },
  {
    icon: HiOutlineSun,
    title: "Presencia de polinizadores",
    text: "El jardín atrae abejas, mariposas y aves, creando un oasis de biodiversidad que también mejora el bienestar térmico y la conexión con la naturaleza.",
  },
]

const timeline = [
  {
    title: "Fase 1 - (nombre de la fase)",
    period: "2026",
    detail: "(Descripción breve de las actividades de esta fase, se muestran ejemplos para labels). ",
    metrics: [
      { label: "Siembra", value: "Febrero 2026" },
      { label: "Floración", value: "Invierno - Primavera" },
      { label: "Actividad", value: "Línea base" },
    ],
    media: {
      src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
      alt: "Mesa de planeación para jardín polinizador",
      type: "image",
      factSheet: {
        title: "Titulo de ficha técnica de la fase",
        detail: "Descripción breve de la ficha técnica",
      },
    },
  },
  {
    title: "Fase 2 - (nombre de la fase)",
    period: "2026",
    detail: "(Descripción breve de las actividades de esta fase, se muestran ejemplos para labels)",
    metrics: [
      { label: "Siembra", value: "Mar - May 2026" },
      { label: "Floración", value: "Jun - Ago 2026" },
      { label: "Actividad", value: "+38% abejas" },
    ],
    media: {
      src: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80",
      alt: "Floración inicial en camas nativas",
      type: "image",
      factSheet: {
        title: "Titulo de ficha técnica de la fase",
        detail: "Descripción breve de la ficha técnica",
      },
    },
  },
]

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80",
    alt: "Flores nativas en pleno color",
  },
  {
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
    alt: "Mariposa alimentandose",
  },
  {
    src: "https://www.soy502.com/sites/default/files/styles/full_node/public/2025/Jul/01/jardin_polinizador_un_refugio_natural_en_medio_de_la_ciudad_cortesia_municipalidad_de_guatemala_3973251.jpg",
    alt: "Sendero con sombra",
  },
  {
    src: "https://www.soy502.com/sites/default/files/styles/escalar_image_inline/public/2025/Jul/01/jardin_polinizador_un_refugio_natural_en_medio_de_la_ciudad_cortesia_municipalidad_de_guatemala_3973253.jpg",
    alt: "Detalle de polinizador",
  },
  {
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
    alt: "Estacion de aprendizaje",
  },
  {
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
    alt: "Jardin al atardecer",
  },
]

const heroBackgroundSrc = "https://www.pexels.com/download/video/6467150/"

function App() {
  return (
    <main className="min-h-screen bg-polli-cream text-polli-charcoal">
      {/*
            <header className="sticky top-0 z-50 bg-polli-forest shadow-md shadow-black/20">
        <NavbarGobMX />
      </header>
      */}

      <HeroSection stats={stats} gallery={gallery} backgroundSrc={heroBackgroundSrc} backgroundType="video" />
      <HighlightsSection highlights={highlights} />
      <TimelineSection timeline={timeline} />
      <GallerySection gallery={gallery} />
    </main>
  )
}

export default App
