const Hero = () => {
  return (
    <div>
      <section className="relative min-h-screen flex items-center overflow-hidden pt-32">
        {/* Background glow */}
        <div className="absolute top-40 right-20 w-[300px] h-[300px] bg-purple-600/30 blur-[120px] rounded-full"></div>
        <div className="container-custom grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content  */}
          <div>
            {/* Small badge */}
            <div className="inline-block px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm mb-6">
              Digital Agency
            </div>
            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold leading-tight font-[space Grotesk]">
              we design digital products that drive{" "}
              <span className="text-purple-500">real results</span>
            </h1>

            {/* SUBTEXT */}
            <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-xl">
              We create modern websites,scalable products, and premium digital
              experiences for growing brands.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="bg-purple-600 hover:bg-purple-700 transition px-8 py-4 rounded-full font-medium">
                Start a Project
              </button>
              <button className="border border-white/15 hover:border-purple-500 transition px-8 py-4 rounded-full font-medium">
                View Our Work
              </button>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative">
            {/* Main CARD */}
            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl">
              {/* TOP BAR */}
              <div className="flex items-center gap-2 mb-10">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>

              {/* MOCK CHart */}
              <div className="space-y-6">
                <div>
                  <p className="text-white/50 text-sm mb-2">Revenue Growth</p>
                  <h2 className="text-5xl font-bold">$29,690</h2>
                </div>
                {/* Fake Graph */}
                <div className="h-40 rounded-2xl bg-linear-to-r from-purple-500/20 to-purple-800/20 border border-white/10 flex items-end p-4">
                  <div className="w-full h-0.5 bg-linear-to-r from-purple-500 to-fuchsia-500 rounded-full"></div>
                </div>
              </div>
            </div>
            {/* floating card */}
            <div className="absolute -bottom-10 -left-10 bg-black border border-white/10 rounded-2xl p-5 backdrop-blur-lg shadow-xl">
              <p className="text-white/50 text-sm">Happy Clients</p>

              <h3 className="text-3xl font-bold mt-2">120+</h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
