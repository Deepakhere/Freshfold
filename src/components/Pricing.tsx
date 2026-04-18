import { CheckCircle2, ArrowRight } from 'lucide-react';

const plans = [
  {
    name: 'Basic Wash',
    price: '₹49',
    unit: 'per kg',
    description: 'Perfect for everyday clothing',
    features: [
      'Machine wash & dry',
      'Standard fold',
      '48-hour delivery',
      'Free pickup above ₹299',
      'Order tracking',
    ],
    popular: false,
    cta: 'Get Started',
  },
  {
    name: 'Premium Care',
    price: '₹99',
    unit: 'per kg',
    description: 'Best for premium garments',
    features: [
      'Separate washing cycle',
      'Hand pressed & folded',
      '48-hour delivery',
      'Always free pickup',
      'Order tracking',
      'Fabric softener included',
      'Zero shrinkage guarantee',
    ],
    popular: true,
    cta: 'Most Popular',
  },
  {
    name: 'Dry Clean',
    price: '₹199',
    unit: 'per piece',
    description: 'For delicate & formal wear',
    features: [
      'Professional dry cleaning',
      'Expert stain removal',
      '72-hour delivery',
      'Always free pickup',
      'Garment bag packaging',
      'Fabric conditioning',
      'Satisfaction guarantee',
    ],
    popular: false,
    cta: 'Get Started',
  },
];

const itemPrices = [
  { item: 'Shirt / T-Shirt', price: '₹40' },
  { item: 'Pants / Jeans', price: '₹50' },
  { item: 'Suit (2 piece)', price: '₹299' },
  { item: 'Saree', price: '₹150' },
  { item: 'Kurta Set', price: '₹120' },
  { item: 'Jacket / Coat', price: '₹199' },
  { item: 'Bed Sheet', price: '₹80' },
  { item: 'Shoes (pair)', price: '₹249' },
];

export default function Pricing() {
  const scrollToSchedule = () => {
    document.querySelector('#schedule')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-cyan-600 font-semibold text-sm uppercase tracking-widest">Transparent Pricing</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4">
            Simple, Honest Pricing
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            No hidden charges. No surprises. Pay only for what you get cleaned.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-7 ${
                plan.popular
                  ? 'bg-cyan-600 text-white shadow-2xl shadow-cyan-600/30 scale-105'
                  : 'bg-white border border-slate-200 shadow-sm'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-4 py-1.5 rounded-full">
                  MOST POPULAR
                </div>
              )}
              <div className="mb-6">
                <h3 className={`font-bold text-xl mb-1 ${plan.popular ? 'text-white' : 'text-slate-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.popular ? 'text-cyan-200' : 'text-slate-500'}`}>
                  {plan.description}
                </p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-slate-900'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.popular ? 'text-cyan-200' : 'text-slate-500'}`}>
                    {plan.unit}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-7">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <CheckCircle2
                      className={`w-4 h-4 flex-shrink-0 ${plan.popular ? 'text-cyan-200' : 'text-emerald-500'}`}
                    />
                    <span className={`text-sm ${plan.popular ? 'text-cyan-100' : 'text-slate-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToSchedule}
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 group active:scale-95 ${
                  plan.popular
                    ? 'bg-white text-cyan-700 hover:bg-cyan-50'
                    : 'bg-cyan-600 text-white hover:bg-cyan-700'
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="px-6 py-5 border-b border-slate-100">
            <h3 className="font-bold text-slate-900 text-lg">Per Item Pricing</h3>
            <p className="text-slate-500 text-sm">For individual items without weight calculation</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y divide-slate-100">
            {itemPrices.map(({ item, price }) => (
              <div key={item} className="p-4 flex justify-between items-center">
                <span className="text-slate-700 text-sm">{item}</span>
                <span className="font-semibold text-slate-900 text-sm">{price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
