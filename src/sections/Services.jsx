import React from "react";
import {
  Palette,
  Code2,
  Rocket,
  Smartphone,
} from "lucide-react";

const services = [
  {
    title: "UI/UX Design",
    description:
      "Beautiful and modern interfaces focused on user experience.",
    icon: Palette,
    className: "md:col-span-2",
  },

  {
    title: "Web Development",
    description:
      "Fast, scalable, and responsive modern websites.",
    icon: Code2,
    className: "md:row-span-2",
  },

  {
    title: "Brand Strategy",
    description:
      "Powerful branding systems for modern businesses.",
    icon: Rocket,
    className: "",
  },

  {
    title: "Mobile Experience",
    description:
      "Responsive experiences optimized for every device.",
    icon: Smartphone,
    className: "md:col-span-2",
  },
];

const Services = () => {
  return (
    <section className="py-32 relative overflow-hidden">

      {/* BG GLOW */}
      <div className="absolute top-40 left-20 w-[300px] h-[300px] bg-purple-600/20 blur-[120px] rounded-full"></div>

      <div className="container-custom relative z-10">

        {/* HEADER */}
        <div className="max-w-3xl">

          <p className="text-purple-400 uppercase tracking-[3px] text-sm mb-4">
            Services
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight font-[Space_Grotesk]">
            We create experiences that people love
          </h2>

        </div>

        {/* BENTO GRID */}
        <div className="grid md:grid-cols-3 auto-rows-[260px] gap-6 mt-20">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-purple-500/40 transition duration-300 ${service.className}`}
              >

                {/* ICON */}
                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">

                  <Icon className="text-purple-400" size={28} />

                </div>

                {/* CONTENT */}
                <div className="mt-10">

                  <h3 className="text-3xl font-bold">
                    {service.title}
                  </h3>

                  <p className="text-white/60 mt-4 leading-relaxed max-w-sm">
                    {service.description}
                  </p>

                </div>

                {/* HOVER GLOW */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-purple-500/5"></div>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default Services;