import Image from "next/image"
import { MessageCircle, Camera, MapPin, Sparkles } from "lucide-react"
import { Catalog } from "@/components/catalog"

const WHATSAPP_NUMBER = "558888326975"
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Olá Isabelly, Gostaria de agendar o meu horário! Poderia me informar os dias e horários disponíveis?",
)

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

const services = [
  {
    name: "Cílios Tufo — Clássico",
    price: "R$ 30,00",
    description:
      "Efeito natural e delicado, fio a fio, realçando o olhar com leveza e sofisticação.",
    image: "/classico.jpg",
    alt: "Olho com aplicação de cílios modelo clássico natural",
  },
  {
    name: "Cílios Tufo — Gatinho",
    price: "R$ 35,00",
    description:
      "Efeito alongado nas laterais, com aquele charme felino que dá um toque marcante e elegante.",
    image: "/cilios.gatinho.jpg",
    alt: "Olho com aplicação de cílios modelo gatinho alongado",
  },
]

export default function Page() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-14">
      {/* Hero */}
      <header className="flex flex-col items-center pt-12 text-center">
        <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-card shadow-lg ring-1 ring-border">
          <Image
            src="/zerozero.jpg"
            alt="Retrato de Isabelly Silva, Lash Designer"
            fill
            priority
            className="object-cover"
            sizes="128px"
          />
        </div>

        <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium tracking-wide text-accent-foreground">
          <Sparkles className="h-3.5 w-3.5" />
          Lash Designer
        </div>

        <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight text-foreground text-balance">
          Isabelly Silva
        </h1>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground text-pretty">
          Design de cílios que valoriza a beleza natural do seu olhar. Técnica,
          cuidado e um resultado que você vai amar.
        </p>
      </header>

      {/* WhatsApp CTA */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 flex items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-4 text-base font-medium text-primary-foreground shadow-md transition-transform active:scale-[0.98] hover:opacity-95"
      >
        <MessageCircle className="h-5 w-5" />
        Agendar pelo WhatsApp
      </a>

      {/* Catálogo */}
      <Catalog services={services} whatsappLink={WHATSAPP_LINK} />

      {/* Contato / rodapé */}
      <footer className="mt-12 flex flex-col items-center gap-4 text-center">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary" />
          Atendimento com hora marcada
        </div>
        <a
          href="https://www.instagram.com/_islashdesign/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
        >
          <Camera className="h-4 w-4" />
          Siga no Instagram
        </a>
        <p className="mt-2 text-xs text-muted-foreground">
          Isabelly Silva · Lash Designer
        </p>
      </footer>
    </main>
  )
}
