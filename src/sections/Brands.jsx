

const brands = [
    "Google",
    "Amazon",
    "Facebook",
    "Apple",
    "Microsoft",
    "Netflix",
]
const Brands = () => {

  return (
   <>
   <section className="py-10">
    <div className="container-custom">

        {/* Top Text */}
        <p className="text-center text-white/50 text-sm mb-8">
        Trusted by 100+ brands worldwide</p>
        {/* Brands row */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {brands.map((brand, index) => (
                <div key={index} className="h-20 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg flex items-center justify-center text-white/70 font-semibold hover:border-purple-500/40 hover:text-white transition">
                    <span className="text-white text-lg font-semibold">{brand}</span>
                </div>
            ))}
        </div>
    </div>
   </section>
   </>
  )
}

export default Brands