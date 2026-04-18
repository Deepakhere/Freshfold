import { Shield, Zap, Leaf, UserCheck, Award, HeartHandshake } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Zero Shrinkage Guarantee',
    description: 'Our advanced washing process ensures your garments retain their original size and shape — every time.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Detergents',
    description: 'We use certified organic, skin-safe detergents that are gentle on clothes and kind to the environment.',
  },
  {
    icon: UserCheck,
    title: 'Separate Washing',
    description: 'Your clothes are never mixed with others. Every order gets its own dedicated wash cycle.',
  },
  {
    icon: Zap,
    title: 'Express 24hr Service',
    description: 'Need it fast? Our express service ensures your clothes are back in 24 hours, clean and crisp.',
  },
  {
    icon: Award,
    title: 'Trained Professionals',
    description: 'Our staff is professionally trained in fabric care, stain removal, and garment finishing techniques.',
  },
  {
    icon: HeartHandshake,
    title: '100% Satisfaction Promise',
    description: 'Not happy with the results? We re-clean your items at absolutely no extra charge.',
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-cyan-600 font-semibold text-sm uppercase tracking-widest">Why FreshFold</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-6">
              We Take Better Care of Your Clothes
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-8">
              With over 5 years of experience and thousands of satisfied customers, FreshFold has become
              the most trusted laundry service in the region. We combine modern technology with careful
              hand-finishing for results you can see and feel.
            </p>

            <div className="flex items-center gap-8">
              {[
                { value: '10,000+', label: 'Happy Customers' },
                { value: '4.9★', label: 'Average Rating' },
                { value: '48hrs', label: 'Turnaround' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="text-2xl font-bold text-slate-900">{value}</div>
                  <div className="text-sm text-slate-500">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group p-5 rounded-2xl border border-slate-100 hover:border-cyan-200 hover:bg-cyan-50/50 transition-all duration-200"
              >
                <div className="bg-cyan-100 group-hover:bg-cyan-200 p-2.5 rounded-xl inline-flex mb-3 transition-colors">
                  <Icon className="w-5 h-5 text-cyan-700" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-1.5 text-sm">{title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
