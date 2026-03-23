import Link from 'next/link';

export const metadata = {
  title: 'Política de Privacidad | On Repeat',
  description: 'Conoce cómo On Repeat recopila, usa y protege tu información personal.',
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="border-b border-[#282828]">
        <div className="max-w-4xl mx-auto px-6 py-8 flex items-center justify-between">
          <Link href="/" className="text-[#A7A7A7] hover:text-white transition-colors text-sm">
            ← Volver al inicio
          </Link>
          <div className="flex gap-4 text-xs text-[#A7A7A7]">
            <Link href="/privacy-policy" className="text-white font-medium">Privacidad</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Términos</Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        {/* Title */}
        <div className="mb-16">
          <p className="text-xs uppercase tracking-widest text-[#af77f5] font-bold mb-4">Legal</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Política de Privacidad</h1>
          <p className="text-[#A7A7A7] text-sm">Última actualización: 22 de marzo de 2026</p>
        </div>

        {/* Intro */}
        <div className="bg-[#121212] rounded-2xl p-6 md:p-8 mb-12 border border-[#282828]">
          <p className="text-[#A7A7A7] leading-relaxed">
            En <strong className="text-white">On Repeat</strong> tomamos en serio tu privacidad. Esta política describe cómo recopilamos, usamos y protegemos tu información personal cuando visitas nuestro sitio web, en cumplimiento de la <strong className="text-white">Ley 1581 de 2012</strong> de Protección de Datos Personales de Colombia, el <strong className="text-white">Decreto 1377 de 2013</strong> y demás normativa aplicable.
          </p>
        </div>

        <div className="space-y-12 text-[#A7A7A7] leading-relaxed">

          {/* 1 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">1. Responsable del Tratamiento</h2>
            <div className="space-y-2">
              <p><strong className="text-white">On Repeat</strong></p>
              <p>Operado desde Colombia</p>
              <p>Correo de contacto: <a href="mailto:onrepeattco@gmail.com" className="text-[#af77f5] hover:underline">onrepeattco@gmail.com</a></p>
            </div>
          </section>

          {/* 2 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">2. Información que Recopilamos</h2>
            <div className="space-y-5">
              <div>
                <h3 className="text-white font-semibold mb-2">a) Información que tú nos proporcionas voluntariamente</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Nombre y correo electrónico a través del formulario de contacto o colaboraciones.</li>
                  <li>Información de pago al adquirir servicios o membresías (procesada de forma segura por Stripe — no almacenamos datos de tarjetas).</li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">b) Información recopilada automáticamente</h3>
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
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">3. Finalidad del Tratamiento</h2>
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
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">4. Notificaciones Push</h2>
            <p className="mb-3">
              Si aceptas recibir notificaciones push, guardamos un <strong className="text-white">token de identificación de tu dispositivo</strong> (proporcionado por Firebase Cloud Messaging de Google) para enviarte actualizaciones de contenido, conciertos y novedades.
            </p>
            <p className="mb-3">
              Este token <strong className="text-white">no contiene información personal identificable</strong> por sí mismo. Puedes revocar este permiso en cualquier momento desde:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>La configuración de notificaciones de tu navegador.</li>
              <li>La configuración de tu dispositivo móvil.</li>
              <li>Enviándonos un correo a <a href="mailto:onrepeattco@gmail.com" className="text-[#af77f5] hover:underline">onrepeattco@gmail.com</a>.</li>
            </ul>
          </section>

          {/* 5 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">5. Cookies</h2>
            <p className="mb-3">El sitio utiliza los siguientes tipos de cookies:</p>
            <div className="space-y-3">
              <div className="bg-[#121212] rounded-xl p-4 border border-[#282828]">
                <p className="text-white font-semibold mb-1">Cookies técnicas / esenciales</p>
                <p className="text-sm">Necesarias para el funcionamiento del sitio. No requieren consentimiento.</p>
              </div>
              <div className="bg-[#121212] rounded-xl p-4 border border-[#282828]">
                <p className="text-white font-semibold mb-1">Cookies de análisis</p>
                <p className="text-sm">Utilizadas para analizar el uso del sitio y mejorar la experiencia. Puedes deshabilitarlas desde la configuración de tu navegador.</p>
              </div>
              <div className="bg-[#121212] rounded-xl p-4 border border-[#282828]">
                <p className="text-white font-semibold mb-1">Cookies de terceros</p>
                <p className="text-sm">Algunos servicios integrados (como TikTok Embed) pueden establecer sus propias cookies. Consulta sus políticas de privacidad respectivas.</p>
              </div>
            </div>
          </section>

          {/* 6 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">6. Proveedores de Servicios (Terceros)</h2>
            <p className="mb-4">Compartimos datos con terceros únicamente en la medida necesaria para operar el sitio:</p>
            <div className="space-y-3">
              {[
                { name: 'Supabase', desc: 'Base de datos y autenticación. Datos almacenados en servidores seguros.', policy: 'https://supabase.com/privacy' },
                { name: 'Firebase (Google)', desc: 'Notificaciones push y almacenamiento de tokens de dispositivo.', policy: 'https://policies.google.com/privacy' },
                { name: 'Stripe', desc: 'Procesamiento de pagos. No almacenamos datos de tarjetas de crédito.', policy: 'https://stripe.com/privacy' },
                { name: 'Mapbox', desc: 'Visualización de mapas interactivos.', policy: 'https://www.mapbox.com/legal/privacy' },
              ].map((provider) => (
                <div key={provider.name} className="bg-[#121212] rounded-xl p-4 border border-[#282828] flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                  <div>
                    <p className="text-white font-semibold">{provider.name}</p>
                    <p className="text-sm">{provider.desc}</p>
                  </div>
                  <a href={provider.policy} target="_blank" rel="noopener noreferrer" className="text-xs text-[#af77f5] hover:underline whitespace-nowrap">Ver política →</a>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm">No vendemos ni alquilamos tu información personal a ningún tercero con fines comerciales.</p>
          </section>

          {/* 7 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">7. Conservación de Datos</h2>
            <p className="mb-3">Conservamos tu información personal durante el tiempo necesario para cumplir con las finalidades descritas en esta política:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong className="text-white">Tokens de notificaciones:</strong> Hasta que revoques el permiso o el token expire.</li>
              <li><strong className="text-white">Datos de contacto:</strong> Hasta que solicites su eliminación o hayan transcurrido 2 años sin actividad.</li>
              <li><strong className="text-white">Datos de pagos:</strong> Según los plazos legales aplicables en Colombia (mínimo 5 años).</li>
              <li><strong className="text-white">Datos de analítica:</strong> De acuerdo con la política del proveedor respectivo.</li>
            </ul>
          </section>

          {/* 8 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">8. Derechos del Titular</h2>
            <p className="mb-4">De acuerdo con la Ley 1581 de 2012, tienes derecho a:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { title: 'Conocer', desc: 'Saber qué datos tenemos sobre ti y para qué los usamos.' },
                { title: 'Actualizar y rectificar', desc: 'Corregir datos inexactos o incompletos.' },
                { title: 'Suprimir', desc: 'Solicitar la eliminación de tus datos cuando no sea necesario conservarlos.' },
                { title: 'Revocar autorización', desc: 'Retirar el consentimiento dado para el tratamiento de tus datos.' },
                { title: 'Acceder', desc: 'Obtener una copia de tus datos personales en nuestro poder.' },
                { title: 'Presentar quejas', desc: 'Ante la Superintendencia de Industria y Comercio (SIC) de Colombia.' },
              ].map((right) => (
                <div key={right.title} className="bg-[#121212] rounded-xl p-4 border border-[#282828]">
                  <p className="text-white font-semibold mb-1">{right.title}</p>
                  <p className="text-sm">{right.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-[#af77f5]/10 border border-[#af77f5]/20 rounded-xl">
              <p className="text-sm">Para ejercer cualquiera de estos derechos, escríbenos a: <a href="mailto:onrepeattco@gmail.com" className="text-[#af77f5] hover:underline font-medium">onrepeattco@gmail.com</a> — Responderemos en un plazo máximo de 15 días hábiles.</p>
            </div>
          </section>

          {/* 9 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">9. Seguridad</h2>
            <p>
              Implementamos medidas técnicas y administrativas razonables para proteger tu información contra acceso no autorizado, pérdida, alteración o divulgación. Utilizamos conexiones cifradas (HTTPS) y trabajamos con proveedores que cumplen estándares de seguridad reconocidos internacionalmente. Sin embargo, ningún sistema es 100% seguro, y no podemos garantizar la seguridad absoluta de la información transmitida por Internet.
            </p>
          </section>

          {/* 10 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">10. Menores de Edad</h2>
            <p>
              Este sitio no está dirigido a menores de 14 años. No recopilamos intencionalmente información personal de menores. Si eres padre o tutor y crees que un menor nos ha proporcionado datos personales, contáctanos para proceder a su eliminación.
            </p>
          </section>

          {/* 11 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">11. Cambios a esta Política</h2>
            <p>
              Podemos actualizar esta Política de Privacidad ocasionalmente. Cuando lo hagamos, actualizaremos la fecha en la parte superior de esta página. Te recomendamos revisarla periódicamente. Si los cambios son significativos, haremos un esfuerzo razonable por notificarte.
            </p>
          </section>

          {/* 12 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">12. Contacto</h2>
            <p className="mb-4">Si tienes preguntas, comentarios o solicitudes relacionadas con esta Política de Privacidad:</p>
            <div className="bg-[#121212] rounded-2xl p-6 border border-[#282828]">
              <p className="text-white font-bold text-lg mb-1">On Repeat</p>
              <p>Colombia</p>
              <a href="mailto:onrepeattco@gmail.com" className="text-[#af77f5] hover:underline">onrepeattco@gmail.com</a>
            </div>
          </section>

        </div>

        {/* Footer links */}
        <div className="mt-16 pt-8 border-t border-[#282828] flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#A7A7A7]">
          <span>© {new Date().getFullYear()} On Repeat. Todos los derechos reservados.</span>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-white font-medium">Política de Privacidad</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Términos y Condiciones</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
