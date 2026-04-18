import { CalendarDays, Truck, Sparkles, PackageCheck } from 'lucide-react';

const steps = [
  {
    icon: CalendarDays,
    step: '01',
    title: 'Schedule Pickup',
    description: 'Fill out our quick form with your clothes details, preferred date, and time. We confirm within minutes.',
    color: 'text-cyan-600',
    bg: 'bg-cyan-50',
    border: 'border-cyan-200',
  },
  {
    icon: Truck,
    step: '02',
    title: 'Free Doorstep Pickup',
    description: 'Our team arrives at your doorstep at your scheduled time and collects your garments with care.',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
  {
    icon: Sparkles,
    step: '03',
    title: 'Expert Cleaning',
    description: 'Your clothes go through our premium cleaning process — washed separately, pressed perfectly.',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
  },
  {
    icon: PackageCheck,
    step: '04',
    title: 'Fresh Delivery',
    description: 'Cleaned, folded, and packed garments are delivered back to your door within 48 hours.',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-cyan-600 font-semibold text-sm uppercase tracking-widest">Simple Process</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4">
            How It Works
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Getting your laundry done has never been this easy. Just four simple steps.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-cyan-200 via-emerald-200 via-amber-200 to-rose-200" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(({ icon: Icon, step, title, description, color, bg, border }) => (
              <div key={step} className="flex flex-col items-center text-center group">
                <div className={`relative ${bg} border-2 ${border} rounded-2xl p-5 mb-5 group-hover:shadow-lg transition-shadow`}>
                  <Icon className={`w-8 h-8 ${color}`} />
                  <span className="absolute -top-3 -right-3 bg-white border-2 border-slate-200 text-slate-500 text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center">
                    {step}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-br from-cyan-600 to-cyan-700 rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl shadow-cyan-600/20">
          <h3 className="text-2xl sm:text-3xl font-bold mb-3">Ready to get started?</h3>
          <p className="text-cyan-100 mb-6 text-lg">Schedule your first pickup today and enjoy 20% off.</p>
          <button
            onClick={() => document.querySelector('#schedule')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-cyan-700 hover:bg-cyan-50 px-8 py-3.5 rounded-2xl font-bold text-lg transition-all hover:shadow-lg active:scale-95"
          >
            Book Free Pickup Now
          </button>
        </div>
      </div>
    </section>
  );
}
