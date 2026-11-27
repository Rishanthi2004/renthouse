import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { CITY_LOCALITIES } from '../data/properties';

interface ContactSectionProps {
  onOpenListProperty: () => void;
}

export function ContactSection({ onOpenListProperty }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Namakkal');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 bg-[#F1EEE6]/70 border-t border-[#282522]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Contact Info + Owner CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <h2 className="font-display text-3xl sm:text-[2.25rem] font-semibold tracking-tight text-[#282522]">
                Let&apos;s Help You Find Your Next Home
              </h2>
              <p className="mt-3 text-[15px] text-[#6A635B] leading-relaxed">
                Looking for a specific street, school proximity, or immediate
                move-in date? Speak with our regional rental advisors across
                Tamil Nadu.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white text-[#493A32] flex items-center justify-center shrink-0 border border-[#282522]/8">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-[#6A635B]">Phone &amp; WhatsApp</p>
                  <p className="text-sm font-semibold text-[#282522] tabular-nums mt-0.5">
                    +91 98422 50108
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white text-[#493A32] flex items-center justify-center shrink-0 border border-[#282522]/8">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-[#6A635B]">Email Enquiries</p>
                  <p className="text-sm font-semibold text-[#282522] mt-0.5">
                    hello@nivasamhomes.in
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white text-[#493A32] flex items-center justify-center shrink-0 border border-[#282522]/8">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-[#6A635B]">Regional Office</p>
                  <p className="text-sm font-medium text-[#282522] mt-0.5">
                    42 Paramathi Road, Namakkal &amp; Fairlands, Salem, Tamil Nadu
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white text-[#493A32] flex items-center justify-center shrink-0 border border-[#282522]/8">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-[#6A635B]">Visit Hours</p>
                  <p className="text-sm font-medium text-[#282522] mt-0.5">
                    Monday – Sunday, 9:00 AM to 7:30 PM IST
                  </p>
                </div>
              </div>
            </div>

            {/* Subtle Owner Banner */}
            <div className="rounded-2xl bg-[#493A32] text-white p-6 mt-6">
              <p className="font-display text-lg font-semibold">
                Have a House to Rent?
              </p>
              <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                List your independent house, apartment, or villa directly with
                verified tenant screening and dedicated local coordination.
              </p>
              <button
                type="button"
                onClick={onOpenListProperty}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF9F5] hover:bg-[#D8C7AE] text-[#282522] text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>List Your Property</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Right: Clean Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white rounded-[28px] p-6 sm:p-8 border border-[#282522]/6 shadow-[0_14px_36px_-18px_rgba(73,58,50,0.16)]"
          >
            {submitted ? (
              <div className="py-12 text-center">
                <div className="w-12 h-12 rounded-2xl bg-[#F1EEE6] text-[#493A32] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#282522]">
                  Enquiry Received
                </h3>
                <p className="mt-2 text-sm text-[#6A635B] max-w-md mx-auto">
                  Thank you, {name}. Our {city} rental coordinator will call you
                  at <span className="font-medium text-[#282522]">{phone}</span>{' '}
                  within 2 business hours with matching verified homes.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-6 px-5 py-2.5 rounded-full bg-[#F1EEE6] hover:bg-[#493A32] text-[#282522] hover:text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#282522]">
                    Request Personalized Home Suggestions
                  </h3>
                  <p className="text-xs text-[#6A635B] mt-1">
                    Share your preferred city, BHK, and move-in timeline.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajeshwari Sundar"
                      className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522] focus:border-[#493A32] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98422 00000"
                      className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522] focus:border-[#493A32] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Preferred City
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522] focus:border-[#493A32] focus:bg-white"
                  >
                    {Object.keys(CITY_LOCALITIES).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Requirement Details
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us your preferred BHK, family size, move-in timeline, or nearby landmark..."
                    className="w-full p-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522] focus:border-[#493A32] focus:bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#493A32] hover:bg-[#362A24] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Request Callback
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
