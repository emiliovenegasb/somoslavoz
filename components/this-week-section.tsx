import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AgendaEventsJsonLd } from "@/components/agenda-events-json-ld"
import { Button } from "@/components/ui/button"
import { AgendaPreviewCard } from "@/components/agenda-preview-card"
import { getUpcomingEventos } from "@/lib/agenda-server"

export async function ThisWeekSection() {
  const eventos = await getUpcomingEventos(4)

  if (eventos.length === 0) return null

  return (
    <section className="bg-muted/40 py-12 min-[590px]:py-16 lg:py-24" id="agenda">
      <AgendaEventsJsonLd eventos={eventos} />
      <div className="mx-auto max-w-7xl px-3 min-[590px]:px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 min-[590px]:mb-8 min-[590px]:gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span
              className="text-primary text-sm font-semibold tracking-widest uppercase"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Agenda
            </span>
            <h2
              className="mt-2 text-[1.65rem] font-bold leading-tight text-foreground min-[590px]:mt-3 min-[590px]:text-3xl sm:text-4xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Esta semana en Templo Central
            </h2>
          </div>
          <Button variant="outline" className="w-full shrink-0 sm:w-auto" asChild>
            <Link href="/agenda" className="inline-flex items-center justify-center gap-2">
              Ver agenda completa
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-2 min-[590px]:gap-3 sm:grid-cols-2 sm:gap-4">
          {eventos.map((evento, index) => {
            const visibility =
              index >= 3
                ? "hidden sm:block"
                : index >= 2
                  ? "hidden min-[590px]:block"
                  : undefined
            return (
              <div key={evento.id} className={visibility}>
                <AgendaPreviewCard evento={evento} />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
