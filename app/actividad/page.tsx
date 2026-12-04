import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Actividad",
};

// Week 17 dashboard: counts entered by hand by the founder, with date and label.
// Aggregate only: no names, no addresses, no data from any group. Update the date with every change.
const UPDATED = "4 de diciembre de 2026";

const rows = [
  {
    label: "Personas contactadas o entrevistadas",
    value: "12",
    note: "Encargada, una fonda, un pipero, personas que reciben pipa y otras. Otras 3 no cuentan: usan la pipa gratis del gobierno.",
    tag: "Lo dijeron personas reales",
  },
  {
    label: "Personas o grupos que anotaron datos en la app",
    value: "8 o más",
    note: "Pipas reales que ya habían recibido, anotadas después. Conteo de la fundadora, aproximado.",
    tag: "Medido, aproximado",
  },
  {
    label: "Lo usaron más de una vez",
    value: "unos 4",
    note: "Conteo de la fundadora, aproximado.",
    tag: "Medido, aproximado",
  },
  {
    label: "Pipas registradas en vivo, en el momento de la entrega",
    value: "0",
    note: "Es la siguiente prueba: 5 pipas en vivo antes de marzo de 2027.",
    tag: "Medido",
  },
  {
    label: "Dijeron que pagarían",
    value: "1",
    note: "Una fonda: $20 por pipa, precio de prueba. Solo de palabra.",
    tag: "Lo dijo una persona",
  },
  {
    label: "Dinero cobrado",
    value: "$0",
    note: "Por ahora no cobramos.",
    tag: "Medido",
  },
];

export default function ActividadPage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-4xl font-bold leading-tight">Actividad</h1>
        <p className="text-xl leading-relaxed text-muted">
          Lo que de verdad ha pasado con Pipa Clara, sin redondear para arriba. Solo totales: nunca nombres ni datos
          de un grupo.
        </p>
        <p className="text-sm text-muted">Actualizado el {UPDATED}. Lo actualiza la fundadora a mano.</p>
      </section>

      <section className="divide-y divide-line rounded-2xl border border-line bg-white">
        {rows.map((r) => (
          <div key={r.label} className="flex items-start justify-between gap-4 p-4">
            <div className="space-y-1">
              <p className="text-lg font-semibold">{r.label}</p>
              <p className="text-base text-muted">{r.note}</p>
              <span className="inline-block rounded-full bg-teal-soft px-3 py-1 text-sm font-semibold text-teal">
                {r.tag}
              </span>
            </div>
            <p className="whitespace-nowrap text-3xl font-bold text-teal">{r.value}</p>
          </div>
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-bold">La medición, probada una vez</h2>
        <p className="leading-relaxed">
          Medimos 5 veces una cubeta con 9.9 litros conocidos. Las lecturas variaron 0.8 cm entre sí. En una cisterna
          de 3 × 2.5 m eso son unos 60 litros. Fue una cubeta, no una cisterna: falta probarlo en una cisterna real.
        </p>
      </section>

      <p className="text-base">
        Las pruebas completas están en la{" "}
        <a
          href="https://github.com/fatimafortes/pipa-clara-venture/blob/main/docs/content/tests.md"
          className="font-semibold text-teal underline"
        >
          bitácora de pruebas
        </a>
        . ¿Quieres probarlo? <Link href="/demo" className="font-semibold text-teal underline">Ve la demo</Link>, sin
        cuenta.
      </p>
    </div>
  );
}
