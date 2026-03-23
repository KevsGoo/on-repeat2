import Link from 'next/link';

export const metadata = {
  title: 'Términos y Condiciones | On Repeat',
  description: 'Lee los términos y condiciones de uso del sitio web de On Repeat.',
};

export default function Terms() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="border-b border-[#282828]">
        <div className="max-w-4xl mx-auto px-6 py-8 flex items-center justify-between">
          <Link href="/" className="text-[#A7A7A7] hover:text-white transition-colors text-sm">
            ← Volver al inicio
          </Link>
          <div className="flex gap-4 text-xs text-[#A7A7A7]">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacidad</Link>
            <Link href="/terms" className="text-white font-medium">Términos</Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        {/* Title */}
        <div className="mb-16">
          <p className="text-xs uppercase tracking-widest text-[#af77f5] font-bold mb-4">Legal</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Términos y Condiciones</h1>
          <p className="text-[#A7A7A7] text-sm">Última actualización: 22 de marzo de 2026</p>
        </div>

        {/* Intro */}
        <div className="bg-[#121212] rounded-2xl p-6 md:p-8 mb-12 border border-[#282828]">
          <p className="text-[#A7A7A7] leading-relaxed">
            Al acceder y utilizar el sitio web de <strong className="text-white">On Repeat</strong> (en adelante, &ldquo;el Sitio&rdquo;), aceptas estos Términos y Condiciones en su totalidad. Si no estás de acuerdo con alguno de ellos, te pedimos que no utilices el Sitio.
          </p>
        </div>

        <div className="space-y-12 text-[#A7A7A7] leading-relaxed">

          {/* 1 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">1. Identificación del Titular</h2>
            <div className="space-y-2">
              <p><strong className="text-white">On Repeat</strong> es una plataforma de contenido musical operada desde Colombia.</p>
              <p>Correo de contacto: <a href="mailto:onrepeattco@gmail.com" className="text-[#af77f5] hover:underline">onrepeattco@gmail.com</a></p>
            </div>
          </section>

          {/* 2 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">2. Uso del Sitio</h2>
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
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">3. Propiedad Intelectual</h2>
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
              Para solicitudes de uso, colaboración o licenciamiento: <a href="mailto:onrepeattco@gmail.com" className="text-[#af77f5] hover:underline">onrepeattco@gmail.com</a>
            </p>
          </section>

          {/* 4 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">4. Contenido de Terceros y Redes Sociales</h2>
            <p className="mb-3">
              El Sitio puede contener embeds, enlaces o referencias a contenido de plataformas de terceros (TikTok, Instagram, Spotify, YouTube, entre otras). On Repeat no es responsable del contenido, las políticas de privacidad ni las prácticas de esas plataformas.
            </p>
            <p>
              Los artistas, sellos discográficos y marcas mencionados en el contenido son propietarios de sus respectivas marcas e imágenes. La aparición de su nombre o contenido en el Sitio no implica ninguna relación contractual o endorsement con On Repeat, salvo que se indique expresamente.
            </p>
          </section>

          {/* 5 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">5. Notificaciones Push</h2>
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
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">6. Pagos y Servicios</h2>
            <p className="mb-3">
              On Repeat puede ofrecer membresías, servicios de contenido exclusivo u otros productos de pago. Al realizar una compra:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Los pagos son procesados de forma segura por <strong className="text-white">Stripe</strong>. On Repeat no almacena datos de tarjetas de crédito o débito.</li>
              <li>Los precios están expresados en la moneda indicada y pueden variar sin previo aviso.</li>
              <li>Una vez realizado el pago, recibirás una confirmación al correo electrónico proporcionado.</li>
              <li>Las políticas de reembolso, cancelación y vigencia de cada servicio serán indicadas específicamente al momento de la compra.</li>
              <li>On Repeat se reserva el derecho de modificar, suspender o cancelar los servicios con previo aviso.</li>
            </ul>
          </section>

          {/* 7 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">7. Exoneración de Responsabilidad</h2>
            <div className="space-y-3">
              <p>
                El Sitio se proporciona <strong className="text-white">&ldquo;tal cual&rdquo;</strong> y <strong className="text-white">&ldquo;según disponibilidad&rdquo;</strong>, sin garantías de ningún tipo, expresas o implícitas.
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
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">8. Privacidad y Datos Personales</h2>
            <p>
              El tratamiento de tus datos personales se rige por nuestra{' '}
              <Link href="/privacy-policy" className="text-[#af77f5] hover:underline">Política de Privacidad</Link>,
              que forma parte integral de estos Términos y Condiciones. Al usar el Sitio, aceptas también dicha política.
            </p>
          </section>

          {/* 9 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">9. Modificaciones a los Términos</h2>
            <p>
              On Repeat se reserva el derecho de modificar estos Términos y Condiciones en cualquier momento. Los cambios entrarán en vigencia desde su publicación en el Sitio. El uso continuado del Sitio después de la publicación de los cambios constituye tu aceptación de los nuevos términos.
            </p>
          </section>

          {/* 10 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">10. Legislación Aplicable y Resolución de Conflictos</h2>
            <p className="mb-3">
              Estos Términos y Condiciones se rigen por las leyes de la <strong className="text-white">República de Colombia</strong>. Cualquier controversia derivada de su interpretación o aplicación será resuelta en primer lugar mediante negociación directa entre las partes.
            </p>
            <p>
              De no llegarse a un acuerdo, las partes se someterán a los tribunales competentes de la ciudad de <strong className="text-white">Bogotá, Colombia</strong>.
            </p>
          </section>

          {/* 11 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-[#282828]">11. Contacto</h2>
            <p className="mb-4">Para preguntas sobre estos Términos y Condiciones:</p>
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
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Política de Privacidad</Link>
            <Link href="/terms" className="text-white font-medium">Términos y Condiciones</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
