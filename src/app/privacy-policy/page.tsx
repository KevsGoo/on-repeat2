import Link from 'next/link';
import BrandNav from '@/components/brand/BrandNav';
import BrandFooter from '@/components/brand/BrandFooter';
import { SkipLink } from '@/components/brand/SkipLink';

export const metadata = {
  title: 'Política de Privacidad | On Repeat',
  description: 'Conoce cómo On Repeat recopila, usa y protege tu información personal.',
};

const H2 = 'uppercase text-[#2b2018] mb-4 pb-3 border-b-2 border-[#2b2018]';
const H2_STYLE: React.CSSProperties = {
  fontFamily: '"Passport Archivo", sans-serif',
  fontWeight: 900,
  fontSize: 'clamp(1.25rem, 2.2vw, 1.6rem)',
  lineHeight: 1.15,
};
const H3 = 'pp-mono text-[11px] uppercase tracking-[0.14em] mb-2';
const CARD = 'p-4 border-2 border-[rgba(43,32,24,0.55)]';
const LINK =
  'text-[#2b2018] underline decoration-[#5a1a2b] decoration-2 underline-offset-2 hover:decoration-[#2b2018]';

export default function PrivacyPolicy() {
  return (
    <div className="onrepeat pp-page min-h-screen bg-[#e8dcc0] text-[#2b2018]">
      <SkipLink />
      <BrandNav />

      <main id="main">
        <section className="pp-paper pp-sec">
          <div className="mx-auto max-w-4xl px-6">
            <Link
              href="/"
              className="pp-link inline-flex min-h-11 items-center"
            >
              ← Volver al inicio
            </Link>
            <div className="pp-doc pp-mono mt-6">
              <span>Documento legal · On Repeat</span>
              <strong>OR · LEG · 002</strong>
            </div>
            <h1 className="pp-title mt-6 text-balance">Política de Privacidad</h1>
            <p className="pp-meta mt-3">Última actualización: 22 de marzo de 2026</p>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
          {/* Intro */}
          <div className="mb-12 border-2 border-[#2b2018] bg-[#f4ecd9] p-6 md:p-8">
            <p className="text-[0.95rem] leading-[1.75]">
              En <strong className="text-[#2b2018]">On Repeat</strong> tomamos en serio tu privacidad. Esta política describe cómo recopilamos, usamos y protegemos tu información personal cuando visitas nuestro sitio web, en cumplimiento de la <strong className="text-[#2b2018]">Ley 1581 de 2012</strong> de Protección de Datos Personales de Colombia, el <strong className="text-[#2b2018]">Decreto 1377 de 2013</strong> y demás normativa aplicable.
            </p>
          </div>

          <div className="space-y-12 text-[0.92rem] leading-[1.75]">
            {/* 1 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>1. Responsable del Tratamiento</h2>
              <div className="space-y-2">
                <p><strong className="text-[#2b2018]">On Repeat</strong></p>
                <p>Operado desde Colombia</p>
                <p>Correo de contacto: <a href="mailto:onrepeattco@gmail.com" className={LINK}>onrepeattco@gmail.com</a></p>
              </div>
            </section>

            {/* 2 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>2. Información que Recopilamos</h2>
              <div className="space-y-5">
                <div>
                  <h3 className={H3}>a) Información que tú nos proporcionas voluntariamente</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Nombre y correo electrónico a través del formulario de contacto o colaboraciones.</li>
                    <li>Información de pago al adquirir servicios o membresías (procesada de forma segura por Stripe — no almacenamos datos de tarjetas).</li>
                  </ul>
                </div>
                <div>
                  <h3 className={H3}>b) Información recopilada automáticamente</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Dirección IP, tipo de navegador, sistema operativo, páginas visitadas y tiempo de permanencia (mediante servicios de analítica).</li>
                    <li>Cookies técnicas y de análisis necesarias para el funcionamiento del sitio.</li>
                    <li>Token de dispositivo para notificaciones push, únicamente con tu consentimiento explícito previo.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 3 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>3. Finalidad del Tratamiento</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Operar y mejorar el funcionamiento del sitio web y la experiencia del usuario.</li>
                <li>Analizar el tráfico y comportamiento de los usuarios para mejorar nuestros contenidos.</li>
                <li>Responder tus consultas, solicitudes de colaboración o información.</li>
                <li>Enviarte notificaciones push sobre nuevo contenido, conciertos y noticias musicales, solo si aceptaste recibirlas.</li>
                <li>Procesar pagos y gestionar membresías o servicios contratados.</li>
                <li>Cumplir con obligaciones legales.</li>
              </ul>
            </section>

            {/* 4 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>4. Notificaciones Push</h2>
              <p className="mb-3">
                Si aceptas recibir notificaciones push, guardamos un <strong className="text-[#2b2018]">token de identificación de tu dispositivo</strong> (proporcionado por Firebase Cloud Messaging de Google) para enviarte actualizaciones de contenido, conciertos y novedades.
              </p>
              <p className="mb-3">
                Este token <strong className="text-[#2b2018]">no contiene información personal identificable</strong> por sí mismo. Puedes revocar este permiso en cualquier momento desde:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>La configuración de notificaciones de tu navegador.</li>
                <li>La configuración de tu dispositivo móvil.</li>
                <li>Enviándonos un correo a <a href="mailto:onrepeattco@gmail.com" className={LINK}>onrepeattco@gmail.com</a>.</li>
              </ul>
            </section>

            {/* 5 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>5. Cookies</h2>
              <p className="mb-3">El sitio utiliza los siguientes tipos de cookies:</p>
              <div className="space-y-3">
                <div className={CARD}>
                  <p className="mb-1 font-semibold text-[#2b2018]">Cookies técnicas / esenciales</p>
                  <p className="text-sm">Necesarias para el funcionamiento del sitio. No requieren consentimiento.</p>
                </div>
                <div className={CARD}>
                  <p className="mb-1 font-semibold text-[#2b2018]">Cookies de análisis</p>
                  <p className="text-sm">Utilizadas para analizar el uso del sitio y mejorar la experiencia. Puedes deshabilitarlas desde la configuración de tu navegador.</p>
                </div>
                <div className={CARD}>
                  <p className="mb-1 font-semibold text-[#2b2018]">Cookies de terceros</p>
                  <p className="text-sm">Algunos servicios integrados (como TikTok Embed) pueden establecer sus propias cookies. Consulta sus políticas de privacidad respectivas.</p>
                </div>
              </div>
            </section>

            {/* 6 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>6. Proveedores de Servicios (Terceros)</h2>
              <p className="mb-4">Compartimos datos con terceros únicamente en la medida necesaria para operar el sitio:</p>
              <div className="space-y-3">
                {[
                  { name: 'Supabase', desc: 'Base de datos y autenticación. Datos almacenados en servidores seguros.', policy: 'https://supabase.com/privacy' },
                  { name: 'Firebase (Google)', desc: 'Notificaciones push y almacenamiento de tokens de dispositivo.', policy: 'https://policies.google.com/privacy' },
                  { name: 'Stripe', desc: 'Procesamiento de pagos. No almacenamos datos de tarjetas de crédito.', policy: 'https://stripe.com/privacy' },
                  { name: 'Mapbox', desc: 'Visualización de mapas interactivos.', policy: 'https://www.mapbox.com/legal/privacy' },
                ].map((provider) => (
                  <div key={provider.name} className="flex flex-col gap-2 border-b-2 border-[rgba(43,32,24,0.4)] pb-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="font-semibold text-[#2b2018]">{provider.name}</p>
                      <p className="text-sm">{provider.desc}</p>
                    </div>
                    <a href={provider.policy} target="_blank" rel="noopener noreferrer" className={`whitespace-nowrap text-xs ${LINK}`}>Ver política →</a>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm">No vendemos ni alquilamos tu información personal a ningún tercero con fines comerciales.</p>
            </section>

            {/* 7 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>7. Conservación de Datos</h2>
              <p className="mb-3">Conservamos tu información personal durante el tiempo necesario para cumplir con las finalidades descritas en esta política:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong className="text-[#2b2018]">Tokens de notificaciones:</strong> Hasta que revoques el permiso o el token expire.</li>
                <li><strong className="text-[#2b2018]">Datos de contacto:</strong> Hasta que solicites su eliminación o hayan transcurrido 2 años sin actividad.</li>
                <li><strong className="text-[#2b2018]">Datos de pagos:</strong> Según los plazos legales aplicables en Colombia (mínimo 5 años).</li>
                <li><strong className="text-[#2b2018]">Datos de analítica:</strong> De acuerdo con la política del proveedor respectivo.</li>
              </ul>
            </section>

            {/* 8 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>8. Derechos del Titular</h2>
              <p className="mb-4">De acuerdo con la Ley 1581 de 2012, tienes derecho a:</p>
              <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
                {[
                  { title: 'Conocer', desc: 'Saber qué datos tenemos sobre ti y para qué los usamos.' },
                  { title: 'Actualizar y rectificar', desc: 'Corregir datos inexactos o incompletos.' },
                  { title: 'Suprimir', desc: 'Solicitar la eliminación de tus datos cuando no sea necesario conservarlos.' },
                  { title: 'Revocar autorización', desc: 'Retirar el consentimiento dado para el tratamiento de tus datos.' },
                  { title: 'Acceder', desc: 'Obtener una copia de tus datos personales en nuestro poder.' },
                  { title: 'Presentar quejas', desc: 'Ante la Superintendencia de Industria y Comercio (SIC) de Colombia.' },
                ].map((right) => (
                  <div key={right.title} className="border-t-2 border-[#2b2018] py-3">
                    <p className="mb-1 font-semibold text-[#2b2018]">{right.title}</p>
                    <p className="text-sm">{right.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 border-2 border-[#2b2018] bg-[#f4ecd9] p-4">
                <p className="text-sm">Para ejercer cualquiera de estos derechos, escríbenos a: <a href="mailto:onrepeattco@gmail.com" className={`${LINK} font-medium`}>onrepeattco@gmail.com</a> — Responderemos en un plazo máximo de 15 días hábiles.</p>
              </div>
            </section>

            {/* 9 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>9. Seguridad</h2>
              <p>
                Implementamos medidas técnicas y administrativas razonables para proteger tu información contra acceso no autorizado, pérdida, alteración o divulgación. Utilizamos conexiones cifradas (HTTPS) y trabajamos con proveedores que cumplen estándares de seguridad reconocidos internacionalmente. Sin embargo, ningún sistema es 100% seguro, y no podemos garantizar la seguridad absoluta de la información transmitida por Internet.
              </p>
            </section>

            {/* 10 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>10. Menores de Edad</h2>
              <p>
                Este sitio no está dirigido a menores de 14 años. No recopilamos intencionalmente información personal de menores. Si eres padre o tutor y crees que un menor nos ha proporcionado datos personales, contáctanos para proceder a su eliminación.
              </p>
            </section>

            {/* 11 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>11. Cambios a esta Política</h2>
              <p>
                Podemos actualizar esta Política de Privacidad ocasionalmente. Cuando lo hagamos, actualizaremos la fecha en la parte superior de esta página. Te recomendamos revisarla periódicamente. Si los cambios son significativos, haremos un esfuerzo razonable por notificarte.
              </p>
            </section>

            {/* 12 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>12. Contacto</h2>
              <p className="mb-4">Si tienes preguntas, comentarios o solicitudes relacionadas con esta Política de Privacidad:</p>
              <div className="border-2 border-[#2b2018] bg-[#f4ecd9] p-6">
                <p
                  className="mb-1 uppercase text-[#2b2018]"
                  style={{ fontFamily: '"Passport Archivo", sans-serif', fontWeight: 900, fontSize: '1.4rem', lineHeight: 1.1 }}
                >
                  On Repeat
                </p>
                <p>Colombia</p>
                <a href="mailto:onrepeattco@gmail.com" className={LINK}>onrepeattco@gmail.com</a>
              </div>
            </section>
          </div>
        </div>
      </main>

      <BrandFooter />
    </div>
  );
}
