import React from 'react';

const DoMoreIntro = () => {
  return (
    <section 
      className="layout-section py-24 md:py-[120px] bg-black" 
      aria-labelledby="do-more-heading"
    >
      <div className="container max-w-[1440px] px-6 mx-auto">
        {/* Second Text Block: De los mejores contenidos en Bogotá */}
        <div className="mb-24 md:mb-[160px]">
          <div className="flex flex-col items-center">
            <div className="w-full md:w-10/12 text-center mb-6 md:mb-8">
              <h2 
                id="do-more-heading"
                className="text-white text-[32px] md:text-[64px] font-bold leading-[1.2] tracking-[-0.02em] m-0"
              >
                De los mejores contenidos en Bogotá
              </h2>
            </div>
            <div className="w-full md:w-6/12 text-center">
              <p className="text-[#a7a7a7] text-base md:text-[18px] leading-[1.6] font-normal m-0">
                Todo lo que hacemos en On Repeat nace del corazón. No hay fórmulas, no hay atajos — hay pasión pura detrás de cada video, cada toma y cada momento que capturamos. Nos exigimos al máximo porque queremos ser referentes del contenido de conciertos y música urbana en Bogotá, y porque cada artista merece que su show sea recordado como se merece. Cuando un artista confía en nosotros, sabe que va a recibir calidad, entrega y amor genuino por lo que hacemos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoMoreIntro;