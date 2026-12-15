import { format, parseISO } from "date-fns"
import { es } from "date-fns/locale"
import type { EventoAgenda } from "@/lib/agenda"
import {
  MINISTERIO_COLORS,
  formatDiaNumero,
  formatHoraEvento,
  formatLugarResumen,
  formatMesCorto,
} from "@/lib/agenda"

function formatDiaCorto(fecha: string): string {
  return format(parseISO(fecha), "EEE", { locale: es }).toUpperCase()
}

function formatFechaCorta(fecha: string): string {
  return `${formatDiaCorto(fecha)} ${formatDiaNumero(fecha)} ${formatMesCorto(fecha)}`
}

export function AgendaPreviewCard({ evento }: { evento: EventoAgenda }) {
  const horario = formatHoraEvento(evento.hora, evento.horaFin)
  const lugar = formatLugarResumen(evento.lugar)

  return (
    <article className="rounded-xl border border-border bg-card p-2.5 shadow-sm min-[590px]:p-3 sm:p-4">
      {/* &lt; 590 px: fila superior con fecha + ministerio, sin columna lateral */}
      <div className="min-[590px]:hidden">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span
            className="text-[11px] font-semibold uppercase tracking-wide text-primary"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {formatFechaCorta(evento.fecha)}
          </span>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${MINISTERIO_COLORS[evento.ministerio]}`}
          >
            {evento.ministerio}
          </span>
        </div>
        <h3
          className="line-clamp-2 text-[0.9375rem] font-semibold leading-snug text-foreground"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {evento.titulo}
        </h3>
        <p className="mt-1 text-xs leading-snug text-muted-foreground">
          {horario}
          <span className="text-muted-foreground/90"> · {lugar}</span>
        </p>
      </div>

      {/* ≥ 590 px */}
      <div className="hidden gap-3 min-[590px]:flex sm:gap-4">
        <div className="flex w-[3.25rem] shrink-0 flex-col items-center justify-center rounded-lg bg-muted px-2 py-1.5 sm:w-auto sm:min-w-[4rem] sm:px-3 sm:py-2">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-primary">
            {formatDiaCorto(evento.fecha)}
          </span>
          <span
            className="text-xl font-bold leading-none text-foreground sm:text-2xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {formatDiaNumero(evento.fecha)}
          </span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
            {formatMesCorto(evento.fecha)}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <span
            className={`mb-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${MINISTERIO_COLORS[evento.ministerio]}`}
          >
            {evento.ministerio}
          </span>
          <h3
            className="line-clamp-2 font-semibold leading-snug text-foreground"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {evento.titulo}
          </h3>
          <p className="mt-1 text-sm leading-snug text-muted-foreground">
            <span className="font-medium text-foreground/80">{horario}</span>
            <span className="text-muted-foreground"> · {lugar}</span>
          </p>
        </div>
      </div>
    </article>
  )
}