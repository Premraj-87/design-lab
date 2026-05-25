import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqData = [
  {
    question: "How long does a project take?",
    answer:
      "Most projects are completed within 2–6 weeks depending on complexity and requirements.",
  },

  {
    question: "Do you provide responsive design?",
    answer:
      "Yes, every website we build is fully responsive and optimized for all devices.",
  },

  {
    question: "Can you redesign existing websites?",
    answer:
      "Absolutely. We can redesign outdated websites into modern premium experiences.",
  },

  {
    question: "Do you offer ongoing support?",
    answer:
      "Yes, we provide maintenance, optimization, and long-term support packages.",
  },
];

const FAQ = () => {

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section className="py-32 relative overflow-hidden">

      {/* BG GLOW */}
      <div className="absolute right-20 top-40 w-[300px] h-[300px] bg-purple-600/20 blur-[120px] rounded-full"></div>

      <div className="container-custom relative z-10">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto">

          <p className="text-purple-400 uppercase tracking-[3px] text-sm mb-4">
            FAQ
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight font-[Space_Grotesk]">
            Frequently asked questions
          </h2>

        </div>

        {/* FAQ LIST */}
        <div className="max-w-4xl mx-auto mt-20 space-y-6">

          {faqData.map((faq, index) => {

            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden"
              >

                {/* QUESTION */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between text-left p-8"
                >

                  <h3 className="text-xl md:text-2xl font-semibold">
                    {faq.question}
                  </h3>

                  <div className="ml-6">

                    {isOpen ? (
                      <Minus className="text-purple-400" />
                    ) : (
                      <Plus className="text-white/70" />
                    )}

                  </div>

                </button>

                {/* ANSWER */}
                {isOpen && (
                  <div className="px-8 pb-8 text-white/60 leading-relaxed text-lg">

                    {faq.answer}

                  </div>
                )}

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default FAQ;