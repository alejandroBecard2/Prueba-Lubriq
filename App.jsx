export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-lubriq-teal" />
            <span className="font-extrabold tracking-wide text-xl">LUBRIQ</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#servicios" className="hover:text-lubriq-teal">Servicios</a>
            <a href="#beneficios" className="hover:text-lubriq-teal">Beneficios</a>
            <a href="#sectores" className="hover:text-lubriq-teal">Sectores</a>
            <a href="#proceso" className="hover:text-lubriq-teal">Proceso</a>
            <a href="#casos" className="hover:text-lubriq-teal">Casos</a>
            <a href="#faq" className="hover:text-lubriq-teal">FAQ</a>
            <a href="#contacto" className="px-3 py-1.5 rounded-xl bg-lubriq-teal text-white hover:opacity-90">Contacto</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-white to-white" />
        <div className="max-w-6xl mx-auto px-4 pt-16 pb-12 relative">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                Filtración y deshidratación de aceites industriales
              </h1>
              <p className="mt-5 text-lg text-slate-700">
                Con <strong>LUBRIQ</strong> optimizas la salud de tus sistemas, reduces paradas
                y alargas la vida del lubricante. Servicio móvil en planta con análisis incluidos
                y tiempos de respuesta rápidos.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#contacto" className="px-5 py-3 rounded-2xl bg-lubriq-teal text-white font-semibold hover:opacity-90">
                  Solicitar diagnóstico
                </a>
                <a href="#servicios" className="px-5 py-3 rounded-2xl border font-semibold hover:bg-slate-50">
                  Ver servicios
                </a>
              </div>
              <div className="mt-6 text-sm text-slate-600">
                Base operativa: Villena (Alicante) · Cobertura España y Portugal
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-slate-100 to-teal-50 border shadow-inner" />
              <div className="absolute -bottom-4 -right-4 rounded-2xl bg-white shadow-lg border px-4 py-3 text-sm">
                <div className="font-semibold">Smart Fluid Care</div>
                <div className="text-slate-600">Filtración · Deshidratación · Análisis</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 py-6 grid md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl font-extrabold">ISO 4406</div>
            <p className="text-slate-600">Objetivos de limpieza por clase</p>
          </div>
          <div>
            <div className="text-2xl font-extrabold">48–72 h</div>
            <p className="text-slate-600">Plazo típico de informe de análisis</p>
          </div>
          <div>
            <div className="text-2xl font-extrabold">70% ahorro</div>
            <p className="text-slate-600">frente a cambio completo de aceite*</p>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-extrabold">Servicios</h2>
        <p className="mt-3 text-slate-700 max-w-3xl">
          Soluciones modulares que se realizan <em>in situ</em> con equipos portátiles de alto rendimiento.
          Integramos análisis para decidir con datos: filtrar, deshidratar o renovar.
        </p>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border shadow-sm">
            <h3 className="text-xl font-bold">Filtración de partículas</h3>
            <p className="mt-2 text-slate-700">
              Carros de filtración 20–40 L/min con medios β&gt;200 para alcanzar objetivos
              ISO 16/14/11 o mejores en hidráulicos, engranajes y turbinas.
            </p>
            <ul className="mt-3 text-sm list-disc ml-4 text-slate-700">
              <li>Conexión en by-pass sin parar la máquina</li>
              <li>Medición de limpieza antes/después</li>
              <li>Fichas de trazabilidad por equipo</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl border shadow-sm">
            <h3 className="text-xl font-bold">Deshidratación de aceites</h3>
            <p className="mt-2 text-slate-700">
              Eliminación de agua libre, emulsionada y disuelta mediante vacío (dehydration) o
              coalescencia, reduciendo corrosión y fallos prematuros.
            </p>
            <ul className="mt-3 text-sm list-disc ml-4 text-slate-700">
              <li>&lt;100 ppm objetivo típico en hidráulicos</li>
              <li>Monitoreo de contenido de agua (KF)</li>
              <li>Aplicable a ISO VG 32–320</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl border shadow-sm">
            <h3 className="text-xl font-bold">Análisis y diagnóstico</h3>
            <p className="mt-2 text-slate-700">
              Paquetes con viscosidad, ISO 4406, Karl Fischer, FTIR/oxidación y metales de desgaste.
              Recomendación de acción y plan de mejora.
            </p>
            <ul className="mt-3 text-sm list-disc ml-4 text-slate-700">
              <li>Informes en 48–72 h</li>
              <li>Alarmas y tendencia por activo</li>
              <li>Plan de muestreo optimizado</li>
            </ul>
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section id="beneficios" className="bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl md:text-4xl font-extrabold">Beneficios para tu planta</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border bg-white">
              <h3 className="font-bold">Menos costes, más disponibilidad</h3>
              <p className="mt-2 text-slate-700">
                Recuperamos el aceite útil y evitamos cambios completos. Reducimos paradas
                y alargamos la vida de bombas, válvulas y cojinetes.
              </p>
            </div>
            <div className="p-6 rounded-2xl border bg-white">
              <h3 className="font-bold">Calidad controlada por datos</h3>
              <p className="mt-2 text-slate-700">
                Cada intervención incluye medición de limpieza y humedad. Decisiones basadas en KPI:
                ISO, ppm de agua, MPC/oxidación.
              </p>
            </div>
            <div className="p-6 rounded-2xl border bg-white">
              <h3 className="font-bold">Implementación rápida</h3>
              <p className="mt-2 text-slate-700">
                Equipos portátiles y conexión en by‑pass: trabajamos mientras la producción continúa.
              </p>
            </div>
            <div className="p-6 rounded-2xl border bg-white">
              <h3 className="font-bold">Impacto ambiental</h3>
              <p className="mt-2 text-slate-700">
                Menor consumo de aceite y residuos. Objetivo: prolongar la vida útil del fluido y del activo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTORES */}
      <section id="sectores" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-extrabold">Sectores que servimos</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {[
            {t:"Energía (térmica, eólica, hidráulica)", d:"Turbinas, multiplicadoras, hidráulicos"},
            {t:"Papel y cartón", d:"Sistemas de lubricación centralizada y prensas"},
            {t:"Cementeras y minería", d:"Engranajes abiertos, molinos, hidráulicos"},
            {t:"Química y proceso", d:"Compresores, bombas, sellos"},
            {t:"Naval y puertos", d:"Hidráulicos, combustibles y diésel"},
            {t:"Alimentaria y bebidas", d:"Sistemas críticos con normativa y auditoría"},
          ].map((s,i)=> (
            <div key={i} className="p-6 rounded-2xl border">
              <div className="font-bold">{s.t}</div>
              <div className="text-slate-700 mt-1 text-sm">{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESO */}
      <section id="proceso" className="bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl md:text-4xl font-extrabold">Cómo trabajamos</h2>
          <ol className="mt-8 grid md:grid-cols-4 gap-6">
            {[
              {t:"1. Diagnóstico", d:"Muestreo inicial y revisión del sistema."},
              {t:"2. Plan de limpieza", d:"Objetivos ISO/ppm y método (filtrar, deshidratar o ambos)."},
              {t:"3. Ejecución", d:"Conexión en by‑pass, control de caudal y mediciones en línea."},
              {t:"4. Informe y seguimiento", d:"Resultados, tendencias y recomendaciones de mejora."},
            ].map((step,i)=> (
              <li key={i} className="p-6 rounded-2xl border bg-white">
                <div className="font-bold">{step.t}</div>
                <div className="text-slate-700 mt-2 text-sm">{step.d}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CASOS DE USO */}
      <section id="casos" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-extrabold">Casos típicos</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border">
            <div className="font-bold">Aceite turbidado por agua</div>
            <p className="mt-2 text-slate-700 text-sm">
              Deshidratación al vacío hasta &lt;100 ppm y filtración fina para restablecer ISO objetivo.
            </p>
          </div>
          <div className="p-6 rounded-2xl border">
            <div className="font-bold">Arranque tras parada</div>
            <p className="mt-2 text-slate-700 text-sm">
              Flushing/filtrado previo para proteger válvulas y servos al volver a producción.
            </p>
          </div>
          <div className="p-6 rounded-2xl border">
            <div className="font-bold">Contaminación por polvo/ingreso</div>
            <p className="mt-2 text-slate-700 text-sm">
              Carro de filtración en by‑pass continuo con control de tendencia ISO 4406.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl md:text-4xl font-extrabold">Preguntas frecuentes</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border bg-white">
              <div className="font-bold">¿Podemos filtrar sin parar la máquina?</div>
              <p className="mt-2 text-slate-700 text-sm">
                Sí, conectamos en by‑pass con caudales seguros y controlados.
              </p>
            </div>
            <div className="p-6 rounded-2xl border bg-white">
              <div className="font-bold">¿Qué aceites tratáis?</div>
              <p className="mt-2 text-slate-700 text-sm">
                Hidráulicos, turbinas, engranajes, compresores y aceites de proceso ISO VG 32–320.
              </p>
            </div>
            <div className="p-6 rounded-2xl border bg-white">
              <div className="font-bold">¿Incluye análisis?</div>
              <p className="mt-2 text-slate-700 text-sm">
                Sí. Viscosidad, ISO 4406, agua (KF) y, cuando procede, FTIR/metales.
              </p>
            </div>
            <div className="p-6 rounded-2xl border bg-white">
              <div className="font-bold">¿Cobertura geográfica?</div>
              <p className="mt-2 text-slate-700 text-sm">
                España y Portugal, con base en Villena (Alicante). Intervenciones planificadas por rutas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA CONTACTO */}
      <section id="contacto" className="max-w-6xl mx-auto px-4 py-16">
        <div className="rounded-3xl border p-8 bg-gradient-to-br from-lubriq-teal to-teal-800 text-white">
          <h2 className="text-3xl md:text-4xl font-extrabold">¿Hablamos de tu aceite?</h2>
          <p className="mt-2 text-teal-100">
            Pide un diagnóstico sin coste: revisamos tu sistema y proponemos el mejor plan de limpieza.
          </p>
          <form className="mt-6 grid md:grid-cols-3 gap-4">
            <input placeholder="Nombre y empresa" className="px-4 py-3 rounded-xl text-slate-900" />
            <input placeholder="Email o teléfono" className="px-4 py-3 rounded-xl text-slate-900" />
            <input placeholder="Ciudad / Planta" className="px-4 py-3 rounded-xl text-slate-900" />
            <textarea placeholder="Equipo y problema (opcional)" className="md:col-span-3 px-4 py-3 rounded-xl text-slate-900 min-h-[100px]" />
            <button type="button" className="md:col-span-3 justify-self-start px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 font-semibold">
              Solicitar diagnóstico
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-6 text-sm text-slate-600">
          <div>
            <div className="font-bold text-slate-900">LUBRIQ</div>
            <p>Smart Fluid Care · Filtración · Deshidratación · Análisis</p>
            <p className="mt-1">Villena (Alicante) · España &amp; Portugal</p>
          </div>
          <div className="md:text-right">
            <a href="#" className="hover:text-lubriq-teal">Aviso legal</a>
            <span className="mx-2">·</span>
            <a href="#" className="hover:text-lubriq-teal">Política de privacidad</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
