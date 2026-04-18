import {
  ArrowRight,
  Star,
  CheckCircle2,
  Truck,
  Clock,
  ShieldCheck,
} from "lucide-react";

const badges = [
  { icon: Star, text: "4.9 Rating", sub: "2k+ reviews" },
  { icon: Truck, text: "Free Pickup", sub: "Door to door" },
  { icon: Clock, text: "48hr Delivery", sub: "Express available" },
];

export default function Hero() {
  const scrollToSchedule = () => {
    document.querySelector("#schedule")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-12 lg:pt-32 lg:pb-32 bg-slate-900 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-cyan-500/10 blur-[120px] -z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-emerald-500/10 blur-[120px] -z-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-cyan-500/20 backdrop-blur-sm border border-cyan-400/30 text-cyan-300 text-sm font-medium px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              20% Off on First Order
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Premium Laundry &
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 block sm:inline">
                {" "}
                Dry Cleaning
              </span>
              <br />
              at Your Doorstep
            </h1>

            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Professional care for your clothes and accessories. Schedule a
              free pickup, we clean with precision, and deliver fresh within 48
              hours.
            </p>

            <ul className="space-y-3 mb-10">
              {[
                "Separate washing per customer — no mixing",
                "Organic, gentle detergents — zero shrinkage",
                "Real-time order tracking",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-slate-200 justify-center lg:justify-start"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={scrollToSchedule}
                className="inline-flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all hover:shadow-2xl hover:shadow-cyan-600/30 active:scale-95 group"
              >
                Schedule Free Pickup
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="tel:8210304361"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all border border-white/20"
              >
                Call Us Now
              </a>
            </div>

            <div className="flex flex-wrap gap-4 mt-12 justify-center lg:justify-start">
              {badges.map(({ icon: Icon, text, sub }) => (
                <div
                  key={text}
                  className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-4 py-3 hover:bg-white/10 transition-colors"
                >
                  <div className="bg-cyan-500/30 p-2 rounded-xl">
                    <Icon className="w-5 h-5 text-cyan-300" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-semibold text-sm">{text}</p>
                    <p className="text-slate-400 text-xs">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Container */}
          <div className="order-1 lg:order-2 relative px-4 sm:px-0 lg:-translate-y-10">
            <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-500/20 to-emerald-500/20 rounded-[2.5rem] blur-2xl opacity-50" />
            <div className="relative">
              <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/8774555/pexels-photo-8774555.jpeg"
                  alt="Premium Laundry Service"
                  className="w-full h-[350px] sm:h-[450px] lg:h-[650px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-2 sm:right-6 bg-white p-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-float">
                <div className="bg-emerald-100 p-3 rounded-xl">
                  <ShieldCheck className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-slate-900 font-bold text-sm">
                    Quality Assured
                  </p>
                  <p className="text-slate-500 text-xs">
                    Professional Fabric Care
                  </p>
                </div>
              </div>

              {/* Decorative Card */}
              <div className="absolute -top-6 -left-2 sm:-left-6 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-2xl hidden sm:flex items-center gap-3">
                <div className="bg-cyan-400/20 p-2 rounded-lg">
                  <Star className="w-5 h-5 text-cyan-400 fill-cyan-400" />
                </div>
                <div className="text-white">
                  <p className="font-bold text-sm text-white">Top Rated</p>
                  <p className="text-slate-400 text-xs">In the City</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden lg:block">
        <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-1.5">
          <div className="w-1.5 h-3 rounded-full bg-white/60" />
        </div>
      </div>
    </section>
  );
}
