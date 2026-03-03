import { Card } from "./Card"
export const CardsContainer = () => {

    const data = [
        {
            id: 1,
            title: "Corredor de floracion",
            description: "Camas de plantas nativas que florecen por temporada para sostener abejas y mariposas.",
            img: "",
            tag: "Alimento",
            tone: "blue"
        },
        {
            id: 2,
            title: "Refugios naturales",
            description: "Espacios con troncos, piedras y follaje denso para descanso y anidacion.",
            img: "",
            tag: "Refugio",
            tone: "gray"
        },
        {
            id: 3,
            title: "Islas de agua",
            description: "Puntos de hidratacion con sombra y humedad para equilibrar el microclima.",
            img: "",
            tag: "Agua",
            tone: "silver"
        },
        {
            id: 4,
            title: "Aula al aire libre",
            description: "Senaletica, practicas de campo y ciencia ciudadana para el campus.",
            img: "",
            tag: "Educacion",
            tone: "black"
        },
    ]

  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {data.map((item) => (
            <Card
                key={item.id}
                {...item}
            />
        ))}
    </section>
  )
}
