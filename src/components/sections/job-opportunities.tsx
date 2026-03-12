import Image from 'next/image';

const JobOpportunities = () => {
  return (
    <section id="fresh-opportunities" className="bg-black py-[120px] md:py-[160px] overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1440px]">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h2 className="text-[32px] md:text-[48px] lg:text-[64px] font-bold tracking-tight text-white mb-4">
            Fresh opportunities
          </h2>
          <p className="text-[#a7a7a7] text-base md:text-[18px]">
            0 jobs in all locations in all categories
          </p>
        </div>

        {/* Awkward Card */}
        <div className="max-w-[840px] mx-auto mb-20 md:mb-32">
          <div className="bg-[#181818] rounded-[24px] p-8 md:p-12 text-center transition-transform duration-300 hover:scale-[1.01]">
            <h3 className="text-white text-[24px] md:text-[32px] font-bold mb-3">
              Wow, this is awkward
            </h3>
            <p className="text-[#a7a7a7] text-base md:text-[18px]">
              Nothing to see here at the moment. Please check back soon!
            </p>
          </div>
        </div>

        {/* Decorative Image Grid */}
        <div className="relative w-full h-auto min-h-[400px] md:min-h-[800px]">
          <div className="grid grid-cols-12 gap-4 md:gap-6 items-start">
            
            {/* Left Large Image - Man with Bike */}
            <div className="col-span-12 md:col-span-5 lg:col-span-6 translate-y-0 md:-translate-y-20">
              <div className="rounded-[24px] overflow-hidden aspect-[4/5] relative">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bd11e98b-8cfd-49aa-96cb-80cecdce3d03-lifeatspotify-com/assets/images/Students_4-b-826-10.jpg"
                  alt="Student with yellow shirt on bike"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* Right Side Stack */}
            <div className="col-span-12 md:col-span-7 lg:col-span-6 grid grid-cols-1 gap-4 md:gap-6">
              
              {/* Top Right - Girl sticking tongue out */}
              <div className="flex justify-start md:justify-end">
                <div className="w-full md:w-[80%] rounded-[24px] overflow-hidden aspect-square relative">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bd11e98b-8cfd-49aa-96cb-80cecdce3d03-lifeatspotify-com/assets/images/Students_7-b-826-8.jpg"
                    alt="Student taking a selfie"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
              </div>

              {/* Bottom Right - Girl with dog on tennis court */}
              <div className="flex justify-center md:justify-start md:-ml-20">
                <div className="w-full md:w-[75%] rounded-[24px] overflow-hidden aspect-[4/5] relative">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bd11e98b-8cfd-49aa-96cb-80cecdce3d03-lifeatspotify-com/assets/images/Students_6-b-826-9.jpg"
                    alt="Student with a dog"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 35vw"
                  />
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JobOpportunities;