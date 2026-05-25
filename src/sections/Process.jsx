const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your brand, goals, and audience before starting the project.",
  },

  {
    number: "02",
    title: "Strategy",
    description:
      "We create a strong digital strategy focused on growth and conversion.",
  },

  {
    number: "03",
    title: "Design",
    description:
      "We design premium user experiences with modern UI principles.",
  },

  {
    number: "04",
    title: "Launch",
    description:
      "We deliver scalable and optimized products ready for the market.",
  },
];

const Process = () => {
  return (
    <>
    <section className="py-30 relative overflow-hidden">
        {/* BACKGROUND GRADIENT */}
      <div className="absolute left-1/2 top-1/2 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full">
      </div>

     <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
            <p className="text-purple-400 text-sm uppercase tracking-[3px] mb-4">
                Our Process
            </p>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight font-[space_Grotesk]">
                Simple process for building digital products
            </h2>
                    
        </div>
        {/* PROCESS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
             {processSteps.map((step, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-purple-500/40 transition duration-300"
            >

              {/* NUMBER */}
              <div className="text-5xl font-bold text-white/10 group-hover:text-purple-500/30 transition">
                {step.number}
              </div>

              {/* TITLE */}
              <h3 className="text-2xl font-semibold mt-8">
                {step.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-white/60 mt-4 leading-relaxed">
                {step.description}
              </p>

            </div>
          ))}

        </div>

       
     </div>



    </section>

    </>
  )
}

export default Process