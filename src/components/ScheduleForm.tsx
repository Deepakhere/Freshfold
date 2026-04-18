import { useState } from 'react';
import { CheckCircle, Loader2, Plus, Minus, Calendar, Clock, User, Mail, Phone, MapPin, FileText } from 'lucide-react';
import { supabase } from '../lib/supabase';

const clothingItems = [
  'T-Shirt / Shirt',
  'Pants / Trousers',
  'Jeans',
  'Kurta / Ethnic Wear',
  'Saree',
  'Lehenga / Salwar',
  'Suit / Blazer',
  'Jacket / Coat',
  'Sweater / Woolen',
  'Bed Sheet / Pillow Cover',
  'Curtain (per panel)',
  'Blanket / Duvet',
];

const accessoryItems = [
  'Shoes (pair)',
  'Sneakers (pair)',
  'Handbag / Purse',
  'Backpack',
  'Leather Belt',
  'Scarf / Dupatta',
  'Cap / Hat',
  'Tie / Pocket Square',
];

const timeSlots = [
  '8:00 AM – 10:00 AM',
  '10:00 AM – 12:00 PM',
  '12:00 PM – 2:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
  '6:00 PM – 8:00 PM',
];

type Step = 'personal' | 'items' | 'confirm';

interface FormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  pickup_date: string;
  pickup_time: string;
  special_instructions: string;
}

interface Counts {
  [key: string]: number;
}

function Counter({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onChange(Math.max(0, value - 1))}
        className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
      >
        <Minus className="w-3 h-3 text-slate-600" />
      </button>
      <span className="w-6 text-center font-semibold text-slate-900 text-sm">{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="w-7 h-7 rounded-lg bg-cyan-100 hover:bg-cyan-200 flex items-center justify-center transition-colors"
      >
        <Plus className="w-3 h-3 text-cyan-700" />
      </button>
    </div>
  );
}

const itemPrices: Record<string, number> = {
  'T-Shirt / Shirt': 40,
  'Pants / Trousers': 50,
  'Jeans': 50,
  'Saree': 150,
  'Kurta / Ethnic Wear': 120,
  'Suit / Blazer': 299,
  'Jacket / Coat': 199,
  'Bed Sheet / Pillow Cover': 80,
  'Shoes (pair)': 249,
  'Sneakers (pair)': 249,
};

export default function ScheduleForm() {
  const [step, setStep] = useState<Step>('personal');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    address: '',
    pickup_date: '',
    pickup_time: '',
    special_instructions: '',
  });
  const [clothesCounts, setClothesCounts] = useState<Counts>({});
  const [accessoryCounts, setAccessoryCounts] = useState<Counts>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const totalItems =
    Object.values(clothesCounts).reduce((a, b) => a + b, 0) +
    Object.values(accessoryCounts).reduce((a, b) => a + b, 0);

  const calculateTotalAmount = () => {
    let total = 0;
    Object.entries(clothesCounts).forEach(([item, qty]) => {
      total += (itemPrices[item] || 60) * qty;
    });
    Object.entries(accessoryCounts).forEach(([item, qty]) => {
      total += (itemPrices[item] || 100) * qty;
    });
    return total;
  };

  const totalAmount = calculateTotalAmount();

  const handlePersonalNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('items');
  };

  const handleItemsNext = () => {
    if (totalItems === 0) {
      setError('Please add at least one item to continue.');
      return;
    }
    setError('');
    setStep('confirm');
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');

    const clothes: Record<string, number> = {};
    const accessories: Record<string, number> = {};

    Object.entries(clothesCounts).forEach(([key, val]) => {
      if (val > 0) clothes[key] = val;
    });
    Object.entries(accessoryCounts).forEach(([key, val]) => {
      if (val > 0) accessories[key] = val;
    });

    try {
      const { error: dbError } = await supabase
        .from('bookings')
        .insert({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          pickup_date: formData.pickup_date,
          pickup_time: formData.pickup_time,
          clothes,
          accessories,
          special_instructions: formData.special_instructions,
          total_items: totalItems,
          total_amount: totalAmount,
          status: 'pending',
        });

      if (dbError) throw dbError;

      const bookingPayload = {
        id: crypto.randomUUID(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        pickup_date: formData.pickup_date,
        pickup_time: formData.pickup_time,
        clothes,
        accessories,
        special_instructions: formData.special_instructions,
        total_items: totalItems,
        total_amount: totalAmount,
        status: 'pending',
      };

      try {
        await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-booking-email`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            },
            body: JSON.stringify({ booking: bookingPayload }),
          }
        );
      } catch {
        // email failure is non-blocking
      }

      setSuccess(true);
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  if (success) {
    return (
      <section id="schedule" className="py-24 bg-slate-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-12 border border-slate-100">
            <div className="flex justify-center mb-6">
              <div className="bg-emerald-100 p-5 rounded-full">
                <CheckCircle className="w-14 h-14 text-emerald-500" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Booking Confirmed!</h2>
            <p className="text-slate-500 mb-2">
              Thank you, <strong className="text-slate-700">{formData.name}</strong>!
            </p>
            <p className="text-slate-500 mb-6">
              A confirmation email has been sent to{' '}
              <strong className="text-slate-700">{formData.email}</strong> with your booking details.
            </p>
            <div className="bg-slate-50 rounded-2xl p-5 text-left mb-6 space-y-2.5">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Pickup Date</span>
                <span className="font-semibold text-slate-900">{formData.pickup_date}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Time Slot</span>
                <span className="font-semibold text-slate-900">{formData.pickup_time}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Total Items</span>
                <span className="font-semibold text-slate-900">{totalItems} items</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm mb-6">
              Our team will arrive at your doorstep during the selected time slot.
              <br />
              For queries, call <a href="tel:8210304361" className="text-cyan-600 font-medium">+91 82103 04261</a>.
            </p>
            <button
              onClick={() => {
                setSuccess(false);
                setStep('personal');
                setFormData({ name: '', email: '', phone: '', address: '', pickup_date: '', pickup_time: '', special_instructions: '' });
                setClothesCounts({});
                setAccessoryCounts({});
              }}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              Schedule Another Pickup
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="schedule" className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-cyan-600 font-semibold text-sm uppercase tracking-widest">Book Now</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4">
            Schedule Your Free Pickup
          </h2>
          <p className="text-slate-500">
            Fill in the details below and we'll be at your door at your preferred time.
          </p>
        </div>

        <div className="flex items-center gap-2 mb-8 justify-center">
          {(['personal', 'items', 'confirm'] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-colors ${
                  step === s
                    ? 'bg-cyan-600 text-white'
                    : ['personal', 'items', 'confirm'].indexOf(step) > i
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {['personal', 'items', 'confirm'].indexOf(step) > i ? '✓' : i + 1}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${step === s ? 'text-cyan-600' : 'text-slate-400'}`}>
                {s === 'personal' ? 'Your Details' : s === 'items' ? 'Select Items' : 'Confirm'}
              </span>
              {i < 2 && <div className="w-8 h-0.5 bg-slate-200 mx-1" />}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          {step === 'personal' && (
            <form onSubmit={handlePersonalNext}>
              <div className="p-8">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Your Details & Pickup Info</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2 sm:grid sm:grid-cols-2 sm:gap-5 contents">
                    <label className="block">
                      <span className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                        <User className="w-4 h-4" /> Full Name
                      </span>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                        placeholder="Rajan Sharma"
                      />
                    </label>
                    <label className="block">
                      <span className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                        <Phone className="w-4 h-4" /> Phone Number
                      </span>
                      <input
                        type="tel"
                        required
                        pattern="[6-9][0-9]{9}"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                        placeholder="9876543210"
                      />
                    </label>
                  </div>
                  <div className="col-span-full">
                    <label className="block">
                      <span className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                        <Mail className="w-4 h-4" /> Email Address
                      </span>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                        placeholder="you@example.com"
                      />
                    </label>
                  </div>
                  <div className="col-span-full">
                    <label className="block">
                      <span className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                        <MapPin className="w-4 h-4" /> Pickup Address
                      </span>
                      <textarea
                        required
                        rows={2}
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none transition-all"
                        placeholder="House No., Street, Locality, City, PIN"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                      <Calendar className="w-4 h-4" /> Pickup Date
                    </span>
                    <input
                      type="date"
                      required
                      min={minDateStr}
                      value={formData.pickup_date}
                      onChange={(e) => setFormData({ ...formData, pickup_date: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                    />
                  </label>
                  <label className="block">
                    <span className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                      <Clock className="w-4 h-4" /> Preferred Time Slot
                    </span>
                    <select
                      required
                      value={formData.pickup_time}
                      onChange={(e) => setFormData({ ...formData, pickup_time: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white transition-all"
                    >
                      <option value="">Select a time slot</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
              <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex justify-end">
                <button
                  type="submit"
                  className="bg-cyan-600 hover:bg-cyan-700 text-white px-7 py-3 rounded-xl font-semibold text-sm transition-all active:scale-95"
                >
                  Next: Select Items →
                </button>
              </div>
            </form>
          )}

          {step === 'items' && (
            <div>
              <div className="p-8">
                <h3 className="text-lg font-bold text-slate-900 mb-1">Select Your Clothing & Accessories</h3>
                <p className="text-slate-500 text-sm mb-6">Add the quantity for each item you want cleaned.</p>

                <div className="mb-8">
                  <h4 className="font-semibold text-slate-700 text-sm uppercase tracking-wide mb-4">Clothing Items</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {clothingItems.map((item) => (
                      <div
                        key={item}
                        className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                          (clothesCounts[item] || 0) > 0
                            ? 'border-cyan-200 bg-cyan-50'
                            : 'border-slate-100 bg-slate-50 hover:border-slate-200'
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-slate-700">{item}</span>
                          <span className="text-xs text-cyan-600 font-semibold">₹{itemPrices[item] || 60} / piece</span>
                        </div>
                        <Counter
                          value={clothesCounts[item] || 0}
                          onChange={(v) => setClothesCounts({ ...clothesCounts, [item]: v })}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-700 text-sm uppercase tracking-wide mb-4">Accessories & Special Items</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {accessoryItems.map((item) => (
                      <div
                        key={item}
                        className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                          (accessoryCounts[item] || 0) > 0
                            ? 'border-amber-200 bg-amber-50'
                            : 'border-slate-100 bg-slate-50 hover:border-slate-200'
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-slate-700">{item}</span>
                          <span className="text-xs text-amber-600 font-semibold">₹{itemPrices[item] || 100} / piece</span>
                        </div>
                        <Counter
                          value={accessoryCounts[item] || 0}
                          onChange={(v) => setAccessoryCounts({ ...accessoryCounts, [item]: v })}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block">
                    <span className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                      <FileText className="w-4 h-4" /> Special Instructions (optional)
                    </span>
                    <textarea
                      rows={3}
                      value={formData.special_instructions}
                      onChange={(e) => setFormData({ ...formData, special_instructions: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none transition-all"
                      placeholder="E.g., stain on blue shirt, handle saree with extra care, use fragrance-free detergent..."
                    />
                  </label>
                </div>

                {error && (
                  <p className="text-rose-600 text-sm mt-4 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
                    {error}
                  </p>
                )}
              </div>
              <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
                <button
                  onClick={() => { setStep('personal'); setError(''); }}
                  className="text-slate-600 hover:text-slate-900 text-sm font-medium"
                >
                  ← Back
                </button>
                <div className="flex items-center gap-4">
                  {totalItems > 0 && (
                    <span className="text-sm font-semibold text-cyan-700 bg-cyan-100 px-3 py-1 rounded-full">
                      {totalItems} item{totalItems !== 1 ? 's' : ''} selected
                    </span>
                  )}
                  <button
                    onClick={handleItemsNext}
                    className="bg-cyan-600 hover:bg-cyan-700 text-white px-7 py-3 rounded-xl font-semibold text-sm transition-all active:scale-95"
                  >
                    Review Booking →
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 'confirm' && (
            <div>
              <div className="p-8">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Review & Confirm Booking</h3>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Your Details</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-slate-500">Name:</span> <span className="font-medium text-slate-900 ml-1">{formData.name}</span></p>
                      <p><span className="text-slate-500">Email:</span> <span className="font-medium text-slate-900 ml-1">{formData.email}</span></p>
                      <p><span className="text-slate-500">Phone:</span> <span className="font-medium text-slate-900 ml-1">{formData.phone}</span></p>
                      <p><span className="text-slate-500">Address:</span> <span className="font-medium text-slate-900 ml-1">{formData.address}</span></p>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Pickup Details</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-slate-500">Date:</span> <span className="font-medium text-slate-900 ml-1">{formData.pickup_date}</span></p>
                      <p><span className="text-slate-500">Time:</span> <span className="font-medium text-slate-900 ml-1">{formData.pickup_time}</span></p>
                      <p><span className="text-slate-500">Total Items:</span> <span className="font-bold text-cyan-700 ml-1">{totalItems}</span></p>
                      <p className="pt-2 border-t border-slate-100 mt-2">
                        <span className="text-slate-500">Estimated Total:</span>
                        <span className="font-bold text-emerald-600 ml-1 text-lg">₹{totalAmount}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {Object.entries(clothesCounts).some(([, v]) => v > 0) && (
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Clothing Items</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {Object.entries(clothesCounts).filter(([, v]) => v > 0).map(([item, qty]) => (
                        <div key={item} className="flex justify-between items-center bg-cyan-50 border border-cyan-100 rounded-xl px-3 py-2">
                          <span className="text-xs text-slate-600 truncate mr-2">{item}</span>
                          <span className="text-xs font-bold text-cyan-700 flex-shrink-0">×{qty}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {Object.entries(accessoryCounts).some(([, v]) => v > 0) && (
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Accessories</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {Object.entries(accessoryCounts).filter(([, v]) => v > 0).map(([item, qty]) => (
                        <div key={item} className="flex justify-between items-center bg-amber-50 border border-amber-100 rounded-xl px-3 py-2">
                          <span className="text-xs text-slate-600 truncate mr-2">{item}</span>
                          <span className="text-xs font-bold text-amber-700 flex-shrink-0">×{qty}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {formData.special_instructions && (
                  <div className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm text-slate-600">
                    <span className="font-medium text-slate-700">Special Instructions: </span>
                    {formData.special_instructions}
                  </div>
                )}

                {error && (
                  <p className="text-rose-600 text-sm mt-4 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
                    {error}
                  </p>
                )}
              </div>
              <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
                <button
                  onClick={() => { setStep('items'); setError(''); }}
                  className="text-slate-600 hover:text-slate-900 text-sm font-medium"
                >
                  ← Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-8 py-3 rounded-xl font-semibold text-sm transition-all active:scale-95 flex items-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Confirming...
                    </>
                  ) : (
                    'Confirm Booking'
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
