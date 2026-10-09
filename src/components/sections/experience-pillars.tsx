import React from 'react';
import { motion } from 'framer-motion';

const ExperiencePillars = () => {
  const pillars = [
    {
      title: "1.4M de Views y Contando",
      description: "Desde el primer video en septiembre arrancamos sin parar. En menos de 180 días y con 95 videos construimos una audiencia real que consume, comenta y comparte. Esto no fue suerte, fue consistencia.\n\nEso es un promedio de 7,800 views por día durante 6 meses seguidos, sin pausas, sin virales comprados, sin trucos. Solo contenido que la gente quería ver. Arrancamos desde cero seguidores y hoy tenemos una comunidad que crece sola porque el contenido habla por sí mismo."
    },
    {
      title: "14.3% de Engagement Rate",
      description: "El promedio en TikTok es 2-5%. Nosotros triplicamos eso. Más de 200K likes y una comunidad que no solo ve, sino que reacciona, opina y está presente.\n\nDetrás de ese número hay +612 comentarios de personas debatiendo, recomendando y descubriendo música nueva, y +8,255 visitas al perfil de gente que llegó a un video y quiso saber más. Un engagement así no se compra, se gana publicando contenido que genuinamente le importa a la gente."
    },
    {
      title: "14,700 Views por Video",
      description: "Cada pieza de contenido que publicamos promedia 14,700 views. No hay fórmula secreta, música buena, criterio real y un formato que engancha desde el primer segundo.\n\nMezclamos conciertos en vivo, reviews, playlists y tendencias en tiempo real para que cada video valga la pena. El resultado es una cuenta donde cualquier video que abras te va a llevar a conocer a cada artista con una recomendación nueva, una canción que no conocías o una opinión. Consistencia de contenido que se refleja directo en los números."
    },
    {
      title: "95 Videos. Un Solo Objetivo.",
      description: "Hablar de música como nadie más lo hace. Conciertos en vivo, reviews, playlists que importan, tendencias antes que todos. Somos la cuenta que los fans de la música ya tienen guardada en su TikTok.\n\nEn menos de 6 meses cubrimos géneros, épocas y artistas de todo el espectro musical, porque la música no tiene un solo sonido y nuestra cuenta tampoco. Cada video es una invitación a escuchar diferente, descubrir lo que no sabías que necesitabas y ser parte de una comunidad que toma la música en serio sin perder el hype."
    }
  ];

  return (
    <motion.section
      className="bg-black py-[120px] md:py-[160px]"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container max-w-[1440px] mx-auto px-6">
        {/* Header Content */}
        <motion.div
          className="flex flex-col items-center text-center mb-[64px]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-[32px] md:text-[48px] lg:text-[64px] font-bold leading-[1.2] text-white tracking-tight mb-6">
            Más de 1.4M de razones para quedarte
          </h2>
          <div className="max-w-[800px]">
            <p className="text-[#A7A7A7] text-[16px] md:text-[18px] leading-[1.6] font-[450]">
              En menos de 6 meses convertimos el amor por la música en una comunidad real. Reviews, playlists, noticias y tendencias todo en un solo lugar, sin filtros y con todo el hype.
            </p>
          </div>
        </motion.div>

        {/* Pillars Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-[24px] p-10 flex flex-col h-full transition-colors duration-200 ease-out cursor-default"
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
              }}
            >
              <h3 className="text-[#000000] text-[24px] md:text-[28px] lg:text-[32px] font-bold leading-[1.2] mb-auto pb-12">
                {pillar.title}
              </h3>
              <p className="text-[#000000] text-[16px] leading-[1.6] font-[450] mt-auto whitespace-pre-line">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ExperiencePillars;
