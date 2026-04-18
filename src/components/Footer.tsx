import { Shirt, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-cyan-600 p-2 rounded-xl">
                <Shirt className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white">FreshFold</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Premium laundry and dry cleaning service at your doorstep. Clean clothes, happy life.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="bg-slate-800 hover:bg-cyan-600 p-2.5 rounded-xl transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm">
              {['Laundry & Wash', 'Dry Cleaning', 'Shoe Care', 'Curtain Cleaning', 'Bed Linen', 'Bag & Leather Care'].map((s) => (
                <li key={s}>
                  <a href="#services" className="hover:text-cyan-400 transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                ['How It Works', '#how-it-works'],
                ['Pricing', '#pricing'],
                ['Reviews', '#testimonials'],
                ['Schedule Pickup', '#schedule'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="hover:text-cyan-400 transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />
                <span>123 Main Street, Dhanbad, Jharkhand 826001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                <a href="tel:+919999999999" className="hover:text-cyan-400 transition-colors">
                  +91 99999 99999
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                <a href="mailto:hello@freshfold.in" className="hover:text-cyan-400 transition-colors">
                  hello@freshfold.in
                </a>
              </li>
            </ul>
            <div className="mt-5 bg-slate-800 rounded-xl p-4">
              <p className="text-xs text-slate-400 mb-1">Working Hours</p>
              <p className="text-white text-sm font-medium">Mon – Sat: 8 AM – 8 PM</p>
              <p className="text-white text-sm font-medium">Sunday: 9 AM – 5 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-slate-500">
          <p>© {currentYear} FreshFold. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
