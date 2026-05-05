import React from 'react';
import Image from 'next/image';

/**
 * FooterCTA Component
 * 
 * Clones the playful pre-footer section with a large "Sound Good?" blue circle,
 * an information box, and two large white pill buttons.
 */
const FooterCTA: React.FC = () => {
  return (
    <section className="bg-black pt-[120px] pb-[80px] overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="relative flex flex-col lg:flex-row items-end lg:items-center justify-between gap-8 lg:gap-0">
          
            {/* Large Blue Circle Graphic */}
            <div className="relative z-10 w-full lg:w-auto flex justify-center lg:justify-start">
              <div 
                className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] lg:w-[540px] lg:h-[540px] rounded-full flex items-center justify-center transition-transform hover:scale-[1.02] duration-500 ease-out"
                style={{ backgroundColor: '#82B1FF' }}
              >
                <h2 className="text-black text-[32px] md:text-[50px] lg:text-[64px] font-[900] leading-[1] text-center whitespace-pre-line tracking-[-0.03em] -rotate-12 transform select-none">
                    On Repeat{"\n"}Collaborations
                  </h2>
              </div>
            </div>

              {/* Right Content Group: Info Box + CTA in one wide card */}
              <div className="w-full lg:max-w-[700px] flex flex-col gap-6 lg:mb-[40px]">
                <div
                  className="p-[32px] md:p-[40px] rounded-[24px] flex flex-col md:flex-row items-center gap-8"
                  style={{
                    background: 'rgba(130, 177, 255, 0.15)',
                    backdropFilter: 'blur(16px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(16px) saturate(180%)',
                    border: '1px solid rgba(130, 177, 255, 0.2)',
                    boxShadow: '0 8px 32px rgba(130, 177, 255, 0.1), inset 0 1px 0 rgba(255,255,255,0.1)'
                  }}
                >
                  <p className="text-black text-[16px] md:text-[18px] font-[500] leading-[1.5] tracking-tight flex-1">
                    En On Repeat estamos siempre abiertos a nuevas colaboraciones. Si eres una empresa, promotora, sello, artista o marca que quiere conectar con la escena urbana de verdad, hablemos. Queremos seguir construyendo contenido de calidad junto a quienes mueven la industria, estar en los mejores eventos y ser parte de los momentos que la gente no olvida. Si tu visión se alinea con la nuestra, hay algo grande que podemos crear juntos.
                  </p>
                  <a 
                    href="#social-media"
                    className="group flex items-center gap-3 bg-white hover:bg-[#f6f6f6] transition-colors rounded-[100px] h-[60px] px-7 no-underline shrink-0"
                  >
                    <span className="text-black text-[18px] font-[700] tracking-tight whitespace-nowrap">Contáctanos</span>
                    <div className="bg-black w-[36px] h-[36px] rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                      <Image 
                        src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bd11e98b-8cfd-49aa-96cb-80cecdce3d03-lifeatspotify-com/assets/images/arrow-right-14.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="invert"
                      />
                    </div>
                  </a>
                </div>
              </div>
        </div>
      </div>
    </section>
  );
};

export default FooterCTA;