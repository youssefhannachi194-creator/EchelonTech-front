import { Zap, Shield, Truck, Headphones, Cpu, Star } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Ultra-Fast Performance",
    description:
      "Latest Intel Core i9 & AMD Ryzen 9 processors with RTX 40 and 50 Series graphics",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Shield,
    title: "Premium Build Quality",
    description: "Military-grade durability with aerospace aluminum chassis",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Truck,
    title: "Free Express Shipping",
    description: "2-3 day delivery worldwide on all gaming laptops",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Headphones,
    title: "24/7 Gaming Support",
    description: "Dedicated support team for gamers, available round the clock",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Cpu,
    title: "Next-Gen Cooling",
    description: "Advanced vapor chamber cooling for sustained performance",
    color: "from-cyan-500 to-teal-500",
  },
  {
    icon: Star,
    title: "Trusted by Pros",
    description: "Join 10,000+ satisfied gamers worldwide",
    color: "from-amber-500 to-yellow-500",
  },
];

function FeatureSection() {
  return (
    <section className="relative z-10 py-0 px-4 sm:px-6 lg:px-8 w-full">
      <div className="w-full">
        {/* Section Header */}
        <div className="w-full text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose <span className="gradient-text">EchelonTech</span>
          </h2>

          <div className="flex justify-center w-full">
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl text-center leading-relaxed">
              Experience the pinnacle of gaming technology with our premium
              selection of high-end gaming laptops
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/10"
            >
              <div
                className={`w-14 h-14 rounded-xl bg-linear-to-r ${feature.color} p-0.5 mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <div className="w-full h-full bg-[#0f0f19] rounded-xl flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/5 group-hover:to-cyan-500/5 transition-all duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 pb-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              10,000+
            </div>
            <p className="text-gray-400 text-sm mt-1">Happy Gamers</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              50+
            </div>
            <p className="text-gray-400 text-sm mt-1">Top Brands</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              24/7
            </div>
            <p className="text-gray-400 text-sm mt-1">Expert Support</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              2-Year
            </div>
            <p className="text-gray-400 text-sm mt-1">Warranty</p>
          </div>
        </div>
        {/* Spacer */}
        <div className="h-5"></div>
      </div>
    </section>
  );
}

export default FeatureSection;
