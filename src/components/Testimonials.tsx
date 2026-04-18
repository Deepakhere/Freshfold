import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Dhanbad',
    rating: 5,
    review:
      'Absolutely love FreshFold! My sarees come back perfectly pressed and looking brand new. The free pickup is such a convenience. Highly recommended!',
    avatar: 'PS',
    service: 'Dry Cleaning',
  },
  {
    name: 'Rajesh Kumar',
    location: 'Bokaro',
    rating: 5,
    review:
      'Very professional service. My suits are always cleaned to perfection. The 48-hour turnaround is impressive. Will definitely continue using their service.',
    avatar: 'RK',
    service: 'Premium Care',
  },
  {
    name: 'Anita Verma',
    location: 'Dhanbad',
    rating: 5,
    review:
      'Been using FreshFold for 6 months now. Their shoe cleaning service is excellent — my white sneakers look brand new every time. Great value!',
    avatar: 'AV',
    service: 'Shoe Care',
  },
  {
    name: 'Suresh Mehta',
    location: 'Giridih',
    rating: 5,
    review:
      'The staff is extremely professional and responsive. I got email confirmation immediately after booking. The clothes smelled fresh and were perfectly folded.',
    avatar: 'SM',
    service: 'Basic Wash',
  },
  {
    name: 'Kavita Singh',
    location: 'Dhanbad',
    rating: 5,
    review:
      'FreshFold transformed my heavy curtains! They came back spotless and wrinkle-free. The delivery was right on time. Excellent service overall!',
    avatar: 'KS',
    service: 'Curtain Cleaning',
  },
  {
    name: 'Amit Tiwari',
    location: 'Hazaribagh',
    rating: 4,
    review:
      "Great service and very friendly pickup staff. Clothes came back clean and neatly packaged. The tracking feature is a nice touch. Will use again!",
    avatar: 'AT',
    service: 'Premium Care',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-cyan-600 font-semibold text-sm uppercase tracking-widest">Customer Reviews</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <span className="font-bold text-slate-900">4.9</span>
            <span className="text-slate-500 text-sm">from 2,000+ reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:shadow-md transition-shadow relative"
            >
              <Quote className="absolute top-5 right-5 w-8 h-8 text-cyan-100" />
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                  <p className="text-slate-400 text-xs">{t.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <p className="text-slate-600 text-sm leading-relaxed mb-4">{t.review}</p>

              <span className="inline-block bg-cyan-100 text-cyan-700 text-xs font-medium px-3 py-1 rounded-full">
                {t.service}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
