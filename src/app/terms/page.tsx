import Link from 'next/link';
import BrandNav from '@/components/brand/BrandNav';
import BrandFooter from '@/components/brand/BrandFooter';
import { SkipLink } from '@/components/brand/SkipLink';

export const metadata = {
  title: 'Términos y Condiciones | On Repeat',
  description: 'Lee los términos y condiciones de uso del sitio web de On Repeat.',
};

const H2 = 'uppercase text-[#2b2018] mb-4 pb-3 border-b-2 border-[#2b2018]';
const H2_STYLE: React.CSSProperties = {
  fontFamily: '"Passport Archivo", sans-serif',
  fontWeight: 900,
  fontSize: 'clamp(1.25rem, 2.2vw, 1.6rem)',
  lineHeight: 1.15,
};
const LINK =
  'text-[#2b2018] underline decoration-[#5a1a2b] decoration-2 underline-offset-2 hover:decoration-[#2b2018]';

export default function Terms() {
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
              <strong>OR · LEG · 001</strong>
            </div>
            <h1 className="pp-title mt-6 text-balance">Términos y Condiciones</h1>
            <p className="pp-meta mt-3">Última actualización: 22 de marzo de 2026</p>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
          {/* Intro */}
          <div className="mb-12 border-2 border-[#2b2018] bg-[#f4ecd9] p-6 md:p-8">
            <p className="text-[0.95rem] leading-[1.75]">
              Al acceder y utilizar el sitio web de <strong className="text-[#2b2018]">On Repeat</strong> (en adelante, &ldquo;el Sitio&rdquo;), aceptas estos Términos y Condiciones en su totalidad. Si no estás de acuerdo con alguno de ellos, te pedimos que no utilices el Sitio.
            </p>
          </div>

          <div className="space-y-12 text-[0.92rem] leading-[1.75]">
            {/* 1 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>1. Identificación del Titular</h2>
              <div className="space-y-2">
                <p><strong className="text-[#2b2018]">On Repeat</strong> es una plataforma de contenido musical operada desde Colombia.</p>
                <p>Correo de contacto: <a href="mailto:onrepeattco@gmail.com" className={LINK}>onrepeattco@gmail.com</a></p>
              </div>
            </section>

            {/* 2 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>2. Uso del Sitio</h2>
              <p className="mb-3">Al utilizar el Sitio, te comprometes a:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Usarlo únicamente para fines lícitos y de acuerdo con estos Términos.</li>
                <li>No intentar acceder de forma no autorizada a ninguna parte del Sitio o sus sistemas.</li>
                <li>No reproducir, distribuir, modificar o explotar comercialmente el contenido sin autorización previa y escrita de On Repeat.</li>
                <li>No transmitir virus, código malicioso ni realizar cualquier acción que pueda dañar, deshabilitar o sobrecargar el Sitio.</li>
                <li>No recopilar datos de otros usuarios del Sitio de manera automatizada o manual sin consentimiento.</li>
              </ul>
            </section>

            {/* 3 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>3. Propiedad Intelectual</h2>
              <p className="mb-3">
                Todo el contenido publicado en el Sitio — incluyendo pero no limitado a videos, fotografías, textos, logotipos, diseños, clips de audio y el nombre &ldquo;On Repeat&rdquo; — es propiedad exclusiva de On Repeat o de sus respectivos autores y está protegido por las leyes colombianas e internacionales de propiedad intelectual.
              </p>
              <p className="mb-3">
                Se prohíbe expresamente:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Reproducir total o parcialmente el contenido del Sitio con fines comerciales sin autorización.</li>
                <li>Usar el nombre, logo o identidad visual de On Repeat sin permiso escrito.</li>
                <li>Descargar y redistribuir videos o material multimedia publicado en el Sitio.</li>
              </ul>
              <p className="mt-3">
                Para solicitudes de uso, colaboración o licenciamiento: <a href="mailto:onrepeattco@gmail.com" className={LINK}>onrepeattco@gmail.com</a>
              </p>
            </section>

            {/* 4 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>4. Contenido de Terceros y Redes Sociales</h2>
              <p className="mb-3">
                El Sitio puede contener embeds, enlaces o referencias a contenido de plataformas de terceros (TikTok, Instagram, Spotify, YouTube, entre otras). On Repeat no es responsable del contenido, las políticas de privacidad ni las prácticas de esas plataformas.
              </p>
              <p>
                Los artistas, sellos discográficos y marcas mencionados en el contenido son propietarios de sus respectivas marcas e imágenes. La aparición de su nombre o contenido en el Sitio no implica ninguna relación contractual o endorsement con On Repeat, salvo que se indique expresamente.
              </p>
            </section>

            {/* 5 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>5. Notificaciones Push</h2>
              <p className="mb-3">
                El Sitio ofrece la posibilidad de suscribirte a notificaciones push para recibir actualizaciones sobre nuevo contenido, conciertos y noticias musicales. Al aceptar las notificaciones:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Consientes el almacenamiento de un token de dispositivo para el envío de dichas notificaciones.</li>
                <li>Entiendes que puedes revocar este permiso en cualquier momento desde tu dispositivo o navegador.</li>
                <li>Recibirás únicamente comunicaciones relacionadas con la actividad de On Repeat.</li>
              </ul>
            </section>

            {/* 6 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>6. Pagos y Servicios</h2>
              <p className="mb-3">
                On Repeat puede ofrecer membresías, servicios de contenido exclusivo u otros productos de pago. Al realizar una compra:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Los pagos son procesados de forma segura por <strong className="text-[#2b2018]">Stripe</strong>. On Repeat no almacena datos de tarjetas de crédito o débito.</li>
                <li>Los precios están expresados en la moneda indicada y pueden variar sin previo aviso.</li>
                <li>Una vez realizado el pago, recibirás una confirmación al correo electrónico proporcionado.</li>
                <li>Las políticas de reembolso, cancelación y vigencia de cada servicio serán indicadas específicamente al momento de la compra.</li>
                <li>On Repeat se reserva el derecho de modificar, suspender o cancelar los servicios con previo aviso.</li>
              </ul>
            </section>

            {/* 7 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>7. Exoneración de Responsabilidad</h2>
              <div className="space-y-3">
                <p>
                  El Sitio se proporciona <strong className="text-[#2b2018]">&ldquo;tal cual&rdquo;</strong> y <strong className="text-[#2b2018]">&ldquo;según disponibilidad&rdquo;</strong>, sin garantías de ningún tipo, expresas o implícitas.
                </p>
                <p>
                  On Repeat no será responsable por:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Interrupciones, errores o indisponibilidad temporal del Sitio.</li>
                  <li>Daños directos, indirectos, incidentales o consecuentes derivados del uso o la imposibilidad de uso del Sitio.</li>
                  <li>La exactitud, completitud o actualidad del contenido informativo publicado.</li>
                  <li>Acciones de terceros, incluyendo proveedores de servicios externos.</li>
                </ul>
              </div>
            </section>

            {/* 8 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>8. Privacidad y Datos Personales</h2>
              <p>
                El tratamiento de tus datos personales se rige por nuestra{' '}
                <Link href="/privacy-policy" className={LINK}>Política de Privacidad</Link>,
                que forma parte integral de estos Términos y Condiciones. Al usar el Sitio, aceptas también dicha política.
              </p>
            </section>

            {/* 9 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>9. Modificaciones a los Términos</h2>
              <p>
                On Repeat se reserva el derecho de modificar estos Términos y Condiciones en cualquier momento. Los cambios entrarán en vigencia desde su publicación en el Sitio. El uso continuado del Sitio después de la publicación de los cambios constituye tu aceptación de los nuevos términos.
              </p>
            </section>

            {/* 10 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>10. Legislación Aplicable y Resolución de Conflictos</h2>
              <p className="mb-3">
                Estos Términos y Condiciones se rigen por las leyes de la <strong className="text-[#2b2018]">República de Colombia</strong>. Cualquier controversia derivada de su interpretación o aplicación será resuelta en primer lugar mediante negociación directa entre las partes.
              </p>
              <p>
                De no llegarse a un acuerdo, las partes se someterán a los tribunales competentes de la ciudad de <strong className="text-[#2b2018]">Bogotá, Colombia</strong>.
              </p>
            </section>

            {/* 11 */}
            <section>
              <h2 className={H2} style={H2_STYLE}>11. Contacto</h2>
              <p className="mb-4">Para preguntas sobre estos Términos y Condiciones:</p>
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
