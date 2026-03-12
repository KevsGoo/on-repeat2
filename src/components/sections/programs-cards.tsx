import React from 'react';

/**
 * ProgramCard Component
 * Represents the individual violet cards in the "What we offer" section.
 * Styling is based on computed_styles and high-level design system.
 */
interface ProgramCardProps {
  durationBadge: string;
  title: string;
  description: string;
  statusText: string;
  eligibilityText?: string;
}

const ProgramCard: React.FC<ProgramCardProps> = ({
  durationBadge,
  title,
  description,
  statusText,
  eligibilityText,
}) => {
  return (
    <div className="flex flex-col justify-between h-full bg-[#af77f5] rounded-[1.5rem] p-6 md:p-10 transition-transform duration-300 hover:scale-[1.02]">
      <div className="mb-12">
        {/* Duration Badge */}
        <div className="inline-block px-4 py-2 border border-black/20 rounded-full mb-6 text-[0.875rem] font-medium leading-[1.4] text-black">
          {durationBadge}
        </div>
        
        {/* Title */}
        <h4 className="text-[2rem] md:text-[2.5rem] font-black tracking-tight leading-[1.2] text-black mb-16 max-w-sm">
          {title}
        </h4>
      </div>

      <div className="space-y-6">
        {/* Main description */}
        <p className="text-[1.125rem] font-[450] leading-[1.6] text-black">
          {description}
        </p>
        
        {/* Status/Additional Info */}
        <p className="text-[1rem] leading-[1.6] text-black/70">
          {statusText}
        </p>

        {/* Eligibility Text (Specific to ETP) */}
        {eligibilityText && (
          <p className="text-[1rem] leading-[1.6] text-black/70">
            {eligibilityText}
          </p>
        )}
      </div>
    </div>
  );
};

/**
 * ProgramsCards Section
 * Container for the "What we offer" section with two high-contrast violet cards.
 */
const ProgramsCards: React.FC = () => {
  return (
    <section className="bg-black py-[120px] md:py-[160px]">
      <div className="container mx-auto px-6 max-w-[1440px]">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-[48px] md:text-[64px] font-bold leading-[1.2] text-white">
            What we offer
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-[1240px] mx-auto">
          {/* Global Summer Internship Card */}
          <ProgramCard
            durationBadge="10 weeks, over summer"
            title="Global Summer Internship Program"
            description="We offer a huge range of opportunities across our business, product and technical teams, and the chance to make a direct impact on how we amplify the voices of creators and inspire and entertain the world. Internship spots are available in multiple locations around the world."
            statusText="Our 2026 summer internship applications are now closed. All students who applied should hear back from the team by mid-April 2026."
          />

          {/* Emerging Talent Card */}
          <ProgramCard
            durationBadge="8-month extension"
            title="Emerging Talent Program"
            description="As a continuation of our Global Summer Internship Program, we offer an opportunity for graduated Spotify summer interns in Product & Technology to join us on a fixed-term basis for an additional 8 month program. The program will start with robust learning about Spotify and then embed participants directly with teams, where they can make an impact and work on exciting and challenging tasks!"
            statusText="Eligibility only applies to graduating summer 2026 Spotify interns in Product & Technology."
          />
        </div>
      </div>
    </section>
  );
};

export default ProgramsCards;