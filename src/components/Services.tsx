import { Shirt, Wind, Footprints, Layers, BedDouble, Backpack } from 'lucide-react';

const services = [
  {
    icon: Shirt,
    title: 'Laundry & Wash',
    description: 'Complete wash, dry, and fold service with gentle care for everyday clothing.',
    items: ['T-Shirts & Shirts', 'Pants & Jeans', 'Ethnic Wear', 'Woolen & Sweaters'],
    color: 'from-cyan-500 to-cyan-600',
    bg: 'bg-cyan-50',
    border: 'border-cyan-100',
  },
  {
    icon: Wind,
    title: 'Dry Cleaning',
    description: 'Expert dry cleaning for delicate fabrics and premium garments.',
    items: ['Suits & Blazers', 'Sarees & Lehengas', 'Silk Garments', 'Formal Wear'],
    color: 'from-emerald-500 to-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
  },
  {
    icon: Footprints,
    title: 'Shoe Care',
    description: 'Professional cleaning and restoration for all types of footwear.',
    items: ['Sneakers & Sports', 'Leather Shoes', 'Boots & Heels', 'Shoe Repair'],
    color: 'from-amber-500 to-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
  },
  {
    icon: Layers,
    title: 'Curtain Cleaning',
    description: 'Deep cleaning service for curtains and heavy drapes at your convenience.',
    items: ['Panel Curtains', 'Eyelet Curtains', 'Sheer Curtains', 'Blackout Curtains'],
    color: 'from-rose-500 to-rose-600',
    bg: 'bg-rose-50',
    border: 'border-rose-100',
  },
  {
    icon: BedDouble,
    title: 'Bed Linen',
    description: 'Hygienic washing and pressing of all your bed linens and pillowcases.',
    items: ['Bed Sheets', 'Pillow Covers', 'Comforters', 'Blankets & Duvets'],
    color: 'from-violet-500 to-violet-600',
    bg: 'bg-violet-50',
    border: 'border-violet-100',
  },
  {
    icon: Backpack,
    title: 'Bag & Leather Care',
    description: 'Specialized cleaning and conditioning for leather goods and bags.',
    items: ['Handbags & Purses', 'Backpacks', 'Leather Jackets', 'Belts & Wallets'],
    color: 'from-slate-600 to-slate-700',
    bg: 'bg-slate-50',
    border: 'border-slate-100',
  },
];

export default function Services() {
  const scrollToSchedule = () => {
    document.querySelector('#schedule')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-cyan-600 font-semibold text-sm uppercase tracking-widest">What We Offer</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4">
            Complete Care for Every Fabric
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            From everyday laundry to delicate dry cleaning — we handle it all with expert precision and gentle care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className={`group rounded-2xl border ${service.border} ${service.bg} p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer`}
              onClick={scrollToSchedule}
            >
              <div className={`inline-flex bg-gradient-to-br ${service.color} p-3 rounded-xl mb-4 shadow-lg`}>
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">{service.title}</h3>
              <p className="text-slate-500 text-sm mb-4 leading-relaxed">{service.description}</p>
              <ul className="space-y-1.5">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
