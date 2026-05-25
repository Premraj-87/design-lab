import React from "react";

const CTA = () => {
  return (
    <section className="py-32 relative overflow-hidden">

      {/* BG GLOW */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 blur-[160px] rounded-full"></div>

      <div className="container-custom relative z-10">

        <div className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl p-10 md:p-20 text-center">

          {/* SMALL TEXT */}
          <p className="text-purple-400 uppercase tracking-[3px] text-sm mb-6">
            Let’s Work Together
          </p>

          {/* HEADING */}
          <h2 className="text-4xl md:text-7xl font-bold leading-tight font-[Space_Grotesk] max-w-5xl mx-auto">

            Ready to build your next digital experience?

          </h2>

          {/* SUBTEXT */}
          <p className="text-white/60 text-lg mt-8 max-w-2xl mx-auto leading-relaxed">

            We help startups and businesses create premium digital products that drive growth and engagement.

          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap justify-center gap-5 mt-12">

            <button className="bg-purple-600 hover:bg-purple-700 transition px-8 py-4 rounded-full font-medium">
              Start a Project
            </button>

            <button className="border border-white/10 hover:border-purple-500 transition px-8 py-4 rounded-full font-medium">
              Book a Call
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default CTA;