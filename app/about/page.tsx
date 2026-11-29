import type { Metadata } from "next";
import Link from "next/link";
import { formatLitersWord, formatMxn } from "@/lib/format";
import {
  DEFAULTS,
  defaultFeePerHousehold,
  detectability,
  minDetectablePct,
  ratios,
  valuePerDelivery,
} from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Por qué",
};

const fam = DEFAULTS.familias;
const v = valuePerDelivery(fam);
const r = ratios(fam);
const low = ratios({ ...fam, collectHours: 1 });
const high = ratios({ ...fam, collectHours: 2 });
const det = detectability(fam);
const minPct = minDetectablePct(fam);
const atMinScenario = { ...fam, shortfallPct: minPct ?? fam.shortfallPct };
const atMin = valuePerDelivery(atMinScenario);
const ratio = (x: number | null) => (x === null ? "—" : `${(Math.round(x * 10) / 10).toLocaleString("es-MX")} a 1`);

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold leading-tight">Por qué Pipa Clara</h1>
        <p className="text-xl leading-relaxed text-muted">
          Cinco cosas: la necesidad, el producto, quién lo usa, el precio y lo que sigue.
        </p>
      </section>

      <section className="space-y-3">
        <p className="text-sm font-bold tracking-widest text-teal">1 · LA NECESIDAD</p>
        <h2 className="text-2xl font-bold">Juntar el dinero de la pipa es el problema</h2>
        <p className="leading-relaxed">
          Donde el agua no llega, los vecinos compran una pipa privada y la comparten. Alguien organiza: pide la pipa,
          cobra la parte de cada casa y persigue a quien no ha pagado.
        </p>
        <blockquote className="rounded-xl border-l-4 border-teal bg-white p-4 italic leading-relaxed">
          &quot;Si es poquito, a veces sí lo pongo yo para que no nos quedemos sin agua [...] Pero sí me da coraje tener
          que estar poniendo de mi dinero y luego andar cobrando.&quot;
          <footer className="mt-2 text-sm not-italic text-muted">
            Una encargada real, noviembre de 2026 (una sola persona, no es un promedio)
          </footer>
        </blockquote>
      </section>

      <section className="space-y-3">
        <p className="text-sm font-bold tracking-widest text-teal">2 · EL PRODUCTO</p>
        <h2 className="text-2xl font-bold">Cuentas claras antes y después de la pipa</h2>
        <ul className="list-disc space-y-1 pl-5 leading-relaxed">
          <li>La encargada anota quién ya dio su parte. El grupo solo ve cuántos, nunca quién.</li>
          <li>
            Normalmente la pipa se pide cuando todos pagaron. Si el agua se acaba, ella puede pedirla de todos modos: la
            app le dice cuánto pone y quién le debe, y solo ella lo ve.
          </li>
          <li>
            Se mide la cisterna antes y después, con foto y hora. La diferencia es evidencia, no sentencia: la medición
            con cinta tiene margen y todavía no la verificamos con un volumen conocido.
          </li>
          <li>Pipa Clara nunca guarda dinero: ella cobra en efectivo, como siempre.</li>
        </ul>
        <Link href="/demo" className="inline-block py-2 font-semibold text-teal underline">
          Verlo con datos de ejemplo
        </Link>
      </section>

      <section className="space-y-3">
        <p className="text-sm font-bold tracking-widest text-teal">3 · QUIÉN LO USA</p>
        <h2 className="text-2xl font-bold">La encargada de la pipa compartida</h2>
        <p className="leading-relaxed">
          La primera usuaria es quien organiza la pipa de su edificio o vecindad. La de nuestro piloto organiza 12
          departamentos y piden una pipa cada 15 días más o menos. Las familias que pagan su parte son el grupo que paga.
        </p>
        <p className="leading-relaxed">
          Segundo grupo en prueba: negocios que compran su propia pipa. Una fonda nos dijo que le serviría para saber
          cuánta agua tiene y comprobar lo que le entregan (una sola fonda).
        </p>
      </section>

      <section className="space-y-3">
        <p className="text-sm font-bold tracking-widest text-teal">4 · EL PRECIO</p>
        <h2 className="text-2xl font-bold">
          {formatMxn(fam.feeMxn)} por pipa, para todo el grupo
        </h2>
        <p className="leading-relaxed">
          Se suman al costo y se reparten en la misma parte que ya cobra quien organiza (unos{" "}
          {formatMxn(defaultFeePerHousehold(fam.households))} por hogar en una cisterna de {fam.households}). Negocios:{" "}
          {formatMxn(20)} por pipa, precio de prueba. <strong>Por ahora no cobramos: hasta hoy, $0 cobrados.</strong> Los
          detalles están en{" "}
          <Link href="/pricing" className="font-semibold text-teal underline">
            Precios
          </Link>
          .
        </p>
        <p className="leading-relaxed">
          La compañía de agua y el pipero nunca pagan ni patrocinan nada: quien es medido no puede pagar la medición.
        </p>
        {/* Week 14 memo: same numbers as the simulator, from lib/pricing.ts */}
        <details id="caso-10-a-1" className="scroll-mt-4 space-y-5 rounded-2xl border border-line bg-white p-5">
          <summary className="cursor-pointer text-lg font-semibold text-teal">
            La cuenta del valor: el caso 10 a 1 (simulación)
          </summary>
          <p className="leading-relaxed">
            <strong>Usuaria:</strong> quien organiza la pipa privada de una cisterna compartida.{" "}
            <strong>Pagan:</strong> los {fam.households} hogares, dentro de su parte. <strong>La misma tarea:</strong>{" "}
            una pipa de {formatMxn(fam.pipaPriceMxn)}, desde que se pide hasta que todos pagaron.
          </p>

          <div className="space-y-2 rounded-2xl border-2 border-amber bg-amber-soft p-5">
            <p className="text-sm font-bold tracking-widest text-amber">HOY</p>
            <ul className="list-disc space-y-1 pl-5 leading-relaxed">
              <li>
                <strong>Dinero:</strong> paga los {formatMxn(fam.pipaPriceMxn)} de su bolsa y cobra después, casa por
                casa. Nadie sabe si la pipa dejó menos.
              </li>
              <li>
                <strong>Tiempo:</strong> de 1 a 2 horas cobrando y anotando en la libreta.
              </li>
              <li>
                <strong>Riesgo:</strong> si el agua se acaba antes, no hay cómo probar nada y el pleito queda entre
                vecinos.
              </li>
            </ul>
            <p className="text-sm italic">
              «Esto me serviría para no tener que estar anotando todo en mi libreta.» Organizadora, sesión real, semana
              13.
            </p>
          </div>

          <div className="space-y-2 rounded-2xl border-2 border-teal bg-white p-5">
            <p className="text-sm font-bold tracking-widest text-teal">CON PIPA CLARA</p>
            <ul className="list-disc space-y-1 pl-5 leading-relaxed">
              <li>
                <strong>Precio:</strong> {formatMxn(fam.feeMxn)} por pipa.
              </li>
              <li>
                <strong>Tiempo:</strong> unos {fam.measureMinutes} minutos midiendo, a cambio del cobro y la libreta.
              </li>
              <li>
                <strong>Riesgo:</strong> un veredicto con su margen, con foto y hora, que los dos lados vieron.
              </li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <table className="w-full text-left text-base">
              <thead className="bg-teal-soft text-teal">
                <tr>
                  <th className="p-3">Valor por pipa</th>
                  <th className="p-3">Pesos</th>
                  <th className="p-3">¿Qué tan cierto?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                <tr>
                  <td className="p-3">
                    Tiempo ahorrado: {fam.collectHours} h − {fam.measureMinutes} min, a {formatMxn(fam.wageMxnHour)} la
                    hora
                  </td>
                  <td className="p-3 font-semibold">{formatMxn(v.time)}</td>
                  <td className="p-3">Salario medido; horas supuestas</td>
                </tr>
                <tr>
                  <td className="p-3">Pipa incompleta: {fam.shortfallPct}% de {formatMxn(fam.pipaPriceMxn)}</td>
                  <td className="p-3 font-semibold">{formatMxn(v.shortfall)}</td>
                  <td className="p-3">Analogía con la gasolina, sin validar</td>
                </tr>
                <tr className="bg-page font-bold">
                  <td className="p-3">Total</td>
                  <td className="p-3">{formatMxn(Math.round(v.total))}</td>
                  <td className="p-3">—</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="space-y-3 rounded-2xl bg-white p-5">
            <p className="text-xl font-bold">La cuenta honesta: todavía no es 10 a 1.</p>
            <ul className="list-disc space-y-1 pl-5 leading-relaxed">
              <li>
                Para el grupo: <strong>{ratio(r.group)}</strong> (entre {ratio(low.group)} y {ratio(high.group)} si cobrar
                toma 1 o 2 horas).
              </li>
              <li>
                Para cada hogar: <strong>{ratio(r.household)}</strong>. El tiempo ahorrado es de quien organiza; a cada
                hogar solo le toca su parte de la protección.
              </li>
              <li>
                Lo que no tiene precio todavía: terminar el pleito de «unos gastan más». En la semana 13, 3 de 5 personas
                dijeron que un vecino que no paga es peor que una pipa incompleta. Pipa Clara lo hace visible; no obliga a
                pagar, así que no lo sumamos.
              </li>
            </ul>
          </div>

          <div className="space-y-2 rounded-2xl bg-teal-soft p-5">
            <p className="text-xl font-bold">Qué tendría que ser cierto</p>
            <p className="leading-relaxed">
              Con un margen de {formatLitersWord(det.marginLiters)}, esta medición solo distingue faltantes de más del{" "}
              {minPct}% de la pipa. Si las pipas dejan ese {minPct}% menos, el valor sube a{" "}
              {formatMxn(Math.round(atMin.total))} y la cuenta da <strong>{ratio(ratios(atMinScenario).group)}</strong>.
              Si dejan menos, la medición no lo ve y el caso descansa en el tiempo ahorrado.
            </p>
            <p className="leading-relaxed">
              <strong>El riesgo principal:</strong> nadie ha medido cuánto faltan las pipas de agua. Las primeras 10
              pipas medidas reemplazan la analogía con la gasolina. No bajamos la cuota para que la cuenta salga: lo que
              falta es medir.
            </p>
            <Link href="/pricing#simulador" className="inline-block py-2 font-semibold text-teal underline">
              Cambia los supuestos en el simulador
            </Link>
          </div>
        </details>
      </section>

      <section className="space-y-3">
        <p className="text-sm font-bold tracking-widest text-teal">5 · LO QUE SIGUE</p>
        <h2 className="text-2xl font-bold">Dos pruebas antes de prometer más</h2>
        <ul className="list-disc space-y-1 pl-5 leading-relaxed">
          <li>
            <strong>Medir un volumen conocido</strong> 5 veces y anotar el peor error. Si pasa del 10% de la pipa, la
            medición no sirve como prueba.
          </li>
          <li>
            <strong>Ver si la encargada registra la siguiente pipa sin que se lo recordemos.</strong> Ese es el riesgo
            más grande: que la use una vez y no vuelva.
          </li>
        </ul>
      </section>
    </div>
  );
}
