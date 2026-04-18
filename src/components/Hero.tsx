import { ArrowRight, Star, CheckCircle2, Truck, Clock } from 'lucide-react';

const badges = [
  { icon: Star, text: '4.9 Rating', sub: '2k+ reviews' },
  { icon: Truck, text: 'Free Pickup', sub: 'Door to door' },
  { icon: Clock, text: '48hr Delivery', sub: 'Express available' },
];

export default function Hero() {
  const scrollToSchedule = () => {
    document.querySelector('#schedule')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/5591581/pexels-photo-5591581.jpeg?auto=compress&cs=tinysrgb&w=1600)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-cyan-900/60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-cyan-500/20 backdrop-blur-sm border border-cyan-400/30 text-cyan-300 text-sm font-medium px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            20% Off on First Order
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Premium Laundry &
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
              {' '}Dry Cleaning
            </span>
            <br />at Your Doorstep
          </h1>

          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            Professional care for your clothes and accessories. Schedule a free pickup,
            we clean with precision, and deliver fresh within 48 hours.
          </p>

          <ul className="space-y-2 mb-10">
            {[
              'Separate washing per customer — no mixing',
              'Organic, gentle detergents — zero shrinkage',
              'Real-time order tracking',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={scrollToSchedule}
              className="inline-flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all hover:shadow-2xl hover:shadow-cyan-600/30 active:scale-95 group"
            >
              Schedule Free Pickup
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="tel:+919999999999"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all border border-white/20"
            >
              Call Us Now
            </a>
          </div>

          <div className="flex flex-wrap gap-4 mt-12">
            {badges.map(({ icon: Icon, text, sub }) => (
              <div
                key={text}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3"
              >
                <div className="bg-cyan-500/30 p-2 rounded-xl">
                  <Icon className="w-5 h-5 text-cyan-300" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{text}</p>
                  <p className="text-slate-400 text-xs">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-1.5">
          <div className="w-1.5 h-3 rounded-full bg-white/60" />
        </div>
      </div>
    </section>
  );
}
