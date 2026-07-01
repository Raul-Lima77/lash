"use client"

import { useState } from "react"
import Image from "next/image"
import { MessageCircle, ChevronDown } from "lucide-react"

type Service = {
  name: string
  price: string
  description: string
  image: string
  alt: string
}

export function Catalog({
  services,
  whatsappLink,
}: {
  services: Service[]
  whatsappLink: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <section className="mt-12" aria-labelledby="catalogo-titulo">
      <div className="flex flex-col items-center text-center">
        <h2
          id="catalogo-titulo"
          className="font-heading text-2xl font-semibold text-foreground"
        >
          Catálogo de Serviços
        </h2>
        <div className="mt-2 h-px w-12 bg-primary/50" />
      </div>

      {/* Toggle */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="catalogo-lista"
        className="group mt-6 flex w-full items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-4 text-left shadow-sm transition-all hover:border-primary/40 hover:shadow-md active:scale-[0.99]"
      >
        <span className="flex flex-col">
          <span className="font-heading text-lg font-semibold text-card-foreground">
            Ver os serviços
          </span>
          <span className="text-sm text-muted-foreground">
            {services.length} modelos de cílios disponíveis
          </span>
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Conteúdo expansível */}
      <div
        id="catalogo-lista"
        className={`grid transition-all duration-500 ease-out ${
          open ? "mt-5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-5">
            {services.map((service) => (
              <li
                key={service.name}
                className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.alt}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    sizes="(max-width: 448px) 100vw, 448px"
                  />
                </div>
                <div className="flex flex-col gap-2 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-xl font-semibold leading-snug text-card-foreground text-balance">
                      {service.name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
                      {service.price}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                    {service.description}
                  </p>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:underline"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Agendar este serviço
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
