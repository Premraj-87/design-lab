import React from "react";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    name: "Starter",
    price: "$499",
    description: "Perfect for small businesses and startups.",
    features: [
      "Landing Page Design",
      "Responsive Website",
      "Basic SEO",
      "Email Support",
    ],
    featured: false,
  },

  {
    name: "Professional",
    price: "$1499",
    description: "Best choice for growing digital brands.",
    features: [
      "Custom Website Design",
      "Premium UI/UX",
      "Advanced SEO",
      "Priority Support",
      "Performance Optimization",
    ],
    featured: true,
  },

  {
    name: "Enterprise",
    price: "$3999",
    description: "Scalable solutions for large businesses.",
    features: [
      "Custom Web Application",
      "Dedicated Team",
      "Advanced Integrations",
      "Analytics Dashboard",
      "24/7 Support",
    ],
    featured: false,
  },
];

const Pricing = () => {
  return (
    <section className="py-32 relative overflow-hidden">

      {/* BG GLOW */}
      <div className="absolute left-1/2 top-40 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/20 blur-[150px] rounded-full"></div>

      <div className="container-custom relative z-10">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto">

          <p className="text-purple-400 uppercase tracking-[3px] text-sm mb-4">
            Pricing
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight font-[Space_Grotesk]">
            Flexible pricing for every business
          </h2>

        </div>

        {/* PRICING GRID */}
        <div className="grid lg:grid-cols-3 gap-8 mt-20">

          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-[32px] border p-10 backdrop-blur-xl transition duration-300 hover:-translate-y-2
              
              ${
                plan.featured
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-white/10 bg-white/5"
              }
              `}
            >

              {/* POPULAR BADGE */}
              {plan.featured && (
                <div className="absolute top-6 right-6 bg-purple-600 text-sm px-4 py-2 rounded-full">
                  Popular
                </div>
              )}

              {/* PLAN NAME */}
              <h3 className="text-3xl font-bold">
                {plan.name}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-white/60 mt-4">
                {plan.description}
              </p>

              {/* PRICE */}
              <div className="mt-10">

                <span className="text-5xl font-bold">
                  {plan.price}
                </span>

                <span className="text-white/50 ml-2">
                  /project
                </span>

              </div>

              {/* FEATURES */}
              <div className="mt-10 space-y-5">

                {plan.features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3"
                  >

                    <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center">

                      <Check size={14} className="text-purple-400" />

                    </div>

                    <span className="text-white/80">
                      {feature}
                    </span>

                  </div>
                ))}

              </div>

              {/* BUTTON */}
              <button
                className={`w-full mt-12 py-4 rounded-full font-medium transition
                  
                ${
                  plan.featured
                    ? "bg-purple-600 hover:bg-purple-700"
                    : "border border-white/10 hover:border-purple-500"
                }
                `}
              >

                Get Started

              </button>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Pricing;