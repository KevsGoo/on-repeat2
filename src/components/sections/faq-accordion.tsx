"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  question: string;
  answer: React.ReactNode;
}

const faqData: FAQItem[] = [
  {
    question: "What is the duration of summer internships @ Spotify?",
    answer: "Our summer internship program runs for 10 weeks between the months of June and August.",
  },
  {
    question: "What locations will interns be based in this summer?",
    answer: "For our summer internships, we're only accepting interns who can join us in our offices in London, Stockholm and NYC. There is no option to participate in our Global Intern Program remotely this summer. To check the location for specific roles, have a look at the program applications when available.",
  },
  {
    question: "What is the summer internship recruitment timeline?",
    answer: "Our 2026 summer internship applications are now closed. All students who applied should hear back from the team by mid-April 2026.",
  },
  {
    question: "Who is eligible for the summer internship program?",
    answer: "Students in their graduating or penultimate year in pursuit of their Associates, Bachelor's, Master's, and PhD degrees, as well as bootcamp certifications.",
  },
  {
    question: "Do you accept applications that are received after the application deadline?",
    answer: "We do not accept any applications that come in after our designated deadline.",
  },
  {
    question: "Do I have to be referred by a Spotify employee to apply or be considered for an internship?",
    answer: "No, we make sure each candidate that applies gets full consideration in the process.",
  },
  {
    question: "Can I apply for early career programming via email or LinkedIn messages?",
    answer: "We only accept applications via our official Spotify Jobs site. Please ensure you’ve submitted an application directly to an active posting.",
  },
  {
    question: "Can I schedule an informational interview with a team member?",
    answer: "While we’d love to chat and meet the students who are passionate about joining Spotify, we are unfortunately unable to schedule pre-interview informational conversations. The best way to learn more is to submit your application officially, and be contacted via a recruiter.",
  },
  {
    question: "Are summer internships rotational?",
    answer: "Our summer internships are not rotational. Rather, you are placed on one team which you will work with during the duration of your 10 weeks at Spotify.",
  },
  {
    question: "Are Spotify internships paid?",
    answer: "Yes!",
  },
  {
    question: "How can I stand out in my application and in the interview process?",
    answer: "Firstly, do your research and let us know why you are interested in Joining the Band! While not required, we love to see cover letters, portfolios and personal websites in addition to your resume to give us a better sense of who you are, your experience and what you are passionate about! Pay close attention to our different program applications and apply to only the ones that you are interested in and that align with your background!",
  },
  {
    question: "If I want to get data and information for my research, what do I do?",
    answer: "You can find publicly available data at our official corporate and news sites.",
  },
  {
    question: "Can I interview someone from Spotify for my thesis?",
    answer: "Unfortunately, we are unable to schedule any interviews, share surveys across the company, or give out non-public information. There are however different sites where you can get publicly available data and information from us.",
  },
  {
    question: "I’m in high school - can I intern at Spotify (if only for a few days)?",
    answer: "Unfortunately, we do not currently offer any internships for high school students.",
  },
  {
    question: "Can I / my school / my students / my org visit a Spotify office?",
    answer: "Due to a high volume of requests, we are not currently taking any requests for office tours/visits.",
  },
  {
    question: "What do you do to promote Diversity, Equity, Inclusion, & Belonging at Spotify?",
    answer: "Spotify’s committed to building a diverse workforce that is reflective of the creators, artists, and consumers on the platform. We aim to empower our teams to do their best work.",
  },
];

const AccordionItem = ({ item, isOpen, onClick }: { item: FAQItem; isOpen: boolean; onClick: () => void }) => {
  return (
    <div className="mb-2 w-full">
      <button
        onClick={onClick}
        className={cn(
          "w-full flex items-center justify-between text-left px-6 py-[22px] transition-all duration-300 ease-out",
          "bg-[#181818] hover:bg-[#282828] rounded-[16px]",
          isOpen ? "rounded-b-none" : ""
        )}
      >
        <span className="text-[16px] font-bold leading-[1.4] text-white">
          {item.question}
        </span>
        <div className={cn("transition-transform duration-300", isOpen ? "rotate-180" : "rotate-0")}>
          <Image 
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bd11e98b-8cfd-49aa-96cb-80cecdce3d03-lifeatspotify-com/assets/images/icon-chevron-down-light-13.svg"
            alt="Toggle"
            width={16}
            height={16}
          />
        </div>
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out bg-[#181818] rounded-b-[16px]",
          isOpen ? "max-h-[500px]" : "max-h-0"
        )}
      >
        <div className="px-6 pb-6 pt-2 text-[#A7A7A7] text-[16px] leading-[1.6]">
          {item.answer}
        </div>
      </div>
    </div>
  );
};

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-black py-[120px] md:py-[160px]">
      <div className="container max-w-[1440px] px-6">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-[48px] md:text-[64px] font-black text-white text-center mb-2 tracking-tighter">
            Still curious?
          </h2>
        </div>

        <div className="max-w-[1072px] mx-auto">
          {faqData.map((item, index) => (
            <AccordionItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onClick={() => toggleAccordion(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}