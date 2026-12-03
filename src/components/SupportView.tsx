import { CheckCircle2, ChevronDown, Mail, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { PageId } from '../data/silencenodes';

interface SupportViewProps {
  onNavigate: (page: PageId) => void;
}

const FAQS = [
  {
    q: 'When does SilenceNodes officially launch?',
    a: 'Official launch is scheduled for 4 April 2027. Until then, this site serves as an interactive pre-launch configurator and catalogue preview.',
  },
  {
    q: 'How are USD prices calculated on this site?',
    a: 'Displayed USD rates are provisional conversions of the supplied INR catalogue using ₹85 = $1. Final billing periods for per-GB plans and exact currency rates will be confirmed prior to launch.',
  },
  {
    q: 'Why are VPS plans marked Out of Stock?',
    a: 'VPS configurations are currently marked out of stock in the pre-launch catalogue while final KVM node allocations and storage tiers are finalized. You can join the VPS Launch Waitlist from the VPS configurator.',
  },
  {
    q: 'Which processors are available per service?',
    a: 'Minecraft plans follow tier-specific allocations (Budget, Standard, Extreme Ryzen). VPS, AI, Web, and Bot hosting support Intel Xeon Platinum, AMD EPYC 9 Turin, and AMD Ryzen 7 7700X selection.',
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function SupportView({ onNavigate }: SupportViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Pre-Launch Availability');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please provide at least a brief description of your inquiry.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="pb-20">
      <section className="pt-10 pb-8 bg-grid-blueprint border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-blue-600">
              We&apos;re Here to Help
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold tracking-tight leading-[1.1] text-slate-950">
              SilenceNodes <span className="text-blue-600">support.</span>
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              For node availability, custom development scopes, and pre-launch inquiries ahead of 4 April 2027, reach the team below.
            </p>
          </div>

          <a
            href="mailto:support@silencenodes.com"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white border border-slate-200 hover:border-blue-400 text-sm font-semibold text-slate-900 transition-colors shrink-0"
          >
            <Mail className="w-4 h-4 text-blue-600" />
            <span>support@silencenodes.com</span>
          </a>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Support Inquiry Form */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-slate-950">
              Send an inquiry
            </h2>
            <p className="text-sm text-slate-600">
              Preview inquiry form — placeholder email <span className="font-mono text-xs">support@silencenodes.com</span> should be updated before production launch.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 space-y-3"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="font-semibold text-emerald-950 text-sm">
                    Inquiry recorded for {name}
                  </h3>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    Topic: {topic}. In this static prototype, no external ticket API is connected—please configure your official support backend or email route prior to launch.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="px-4 py-2 rounded-lg bg-white border border-emerald-300 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700">Your Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700">Email Address</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700">Topic</span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-sm focus:border-blue-600 focus:outline-none"
                >
                  <option>Pre-Launch Availability</option>
                  <option>Minecraft &amp; Game Hosting</option>
                  <option>VPS Waitlist &amp; Specifications</option>
                  <option>AI / Web / Bot Hosting</option>
                  <option>Custom Development Services</option>
                  <option>Billing &amp; Terms</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700">Message</span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your server requirements, preferred region, or questions..."
                  className="w-full p-3.5 rounded-xl border border-slate-300 text-sm focus:border-blue-600 focus:outline-none resize-none"
                />
              </label>

              {error && <p className="text-xs font-medium text-red-600">{error}</p>}

              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="text-xs font-semibold text-slate-600 hover:text-blue-600 cursor-pointer"
                >
                  Review Terms of Service
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* FAQ Accordion */}
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold tracking-wider uppercase text-blue-600">
              Common Questions
            </p>
            <h2 className="font-display text-xl font-bold text-slate-950">
              Pre-launch details
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl bg-white border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-sm font-bold text-slate-950">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
