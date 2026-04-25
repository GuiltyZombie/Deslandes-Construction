import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Star, 
  CheckCircle2, 
  Hammer, 
  Layout, 
  PaintBucket, 
  DoorOpen, 
  Fan, 
  Wind, 
  ArrowRight,
  Menu,
  X,
  MessageSquare,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Testimonial {
  name: string;
  rating: number;
  text: string;
  date: string;
  initials: string;
}

// --- Data ---
const testimonials: Testimonial[] = [
  {
    name: "Ron Rigby",
    rating: 5,
    text: "I hired Dean after watching him and his crew build a large deck across the street. His work is beautiful. He was punctual, professional, and extremely detail-oriented.",
    date: "5 months ago",
    initials: "RR"
  },
  {
    name: "Paul Lehman",
    rating: 5,
    text: "We hired Deslandes Construction to replace our old, worn deck, and we couldn’t be happier with the results. Dean responded promptly to our inquiry, and he, Chef, and Paul did an outstanding job that went above and beyond our expectations.",
    date: "5 months ago",
    initials: "PL"
  },
  {
    name: "Sundar M",
    rating: 5,
    text: "I hired Dean to help with a few projects around the house — drywall repair, baseboard replacement, painting and few other handyman fixes— and I’m genuinely impressed with his work.",
    date: "A year ago",
    initials: "SM"
  },
  {
    name: "Erin Stevenson",
    rating: 5,
    text: "Professional, helpful and worked with me on timelines for installing the door. I then contacted Dean to help with installing ceiling fans. He was just as professional and helpful.",
    date: "11 months ago",
    initials: "ES"
  }
];

const services = [
  {
    title: "Custom Deck Building",
    description: "Expertly crafted outdoor living spaces. We specialize in replacement and large-scale new deck constructions.",
    icon: <Layout className="w-6 h-6" />,
    features: ["Composite & Wood", "Structural Repairs", "Large Decks"]
  },
  {
    title: "Interior Renovations",
    description: "Modernizing your home from the inside out with quality baseboard, drywall, and custom carpentry.",
    icon: <Hammer className="w-6 h-6" />,
    features: ["Drywall Repair", "Baseboards", "Trim Work"]
  },
  {
    title: "Professional Painting",
    description: "Crisp, clean finishes for walls and trim that completely transform your living environment.",
    icon: <PaintBucket className="w-6 h-6" />,
    features: ["Interior Painting", "Cabinetry", "Accent Walls"]
  },
  {
    title: "Specialty Installations",
    description: "From ceiling fans to window AC units and doors, we handle the technical installs with precision.",
    icon: <Fan className="w-6 h-6" />,
    features: ["Doors & Windows", "Electrical Fixtures", "Appliances"]
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-orange-600 rounded flex items-center justify-center font-extrabold text-white text-xl">D</div>
          <div className="flex flex-col">
            <span className={`font-extrabold text-xl tracking-tight leading-none uppercase ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>
              DESLANDES
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-orange-600 uppercase">
              Construction Inc.
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex flex-col items-end">
            <a 
              href="tel:2266006287" 
              className="flex items-center gap-2 text-slate-800 font-extrabold hover:text-orange-600 transition-colors uppercase text-sm tracking-wide"
            >
              <Phone className="w-4 h-4 text-orange-600" />
              (226) 600-6287
            </a>
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Serving Cambridge & Area</span>
          </div>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-orange-600 text-white px-8 py-3 rounded font-extrabold text-xs uppercase tracking-widest hover:bg-orange-700 transition-all active:scale-95 flex items-center gap-2 shadow-lg shadow-orange-100"
          >
            Get a Quote
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-900">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="p-4 space-y-4">
              <a href="tel:2266006287" className="flex items-center gap-3 text-lg font-bold text-slate-900">
                <Phone className="text-amber-600" /> (226) 600-6287
              </a>
              <button 
                onClick={() => {
                  setIsOpen(false);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full bg-slate-900 text-white py-4 rounded-sm font-bold flex items-center justify-center gap-2"
              >
                Request Free Estimate
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
    <div className="absolute inset-0 bg-slate-50 -z-10" />
    <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-2 mb-6">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />)}
          </div>
          <span className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">5.0 | 8 Verified Google Reviews</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-8 uppercase italic">
          Quality <span className="text-orange-600 not-italic">Honest</span> Work.
        </h1>
        
        <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed font-medium">
          Based in Cambridge, Deslandes Construction Inc. delivers professional deck building and premium home renovations with military-grade precision.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-orange-600 text-white px-10 py-5 rounded font-black text-lg hover:bg-orange-700 transition-all flex items-center justify-center gap-3 group shadow-2xl shadow-orange-200 uppercase tracking-tight"
          >
            Get a Free Quote
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          <a 
            href="tel:2266006287"
            className="bg-white border-2 border-slate-900 text-slate-900 px-10 py-5 rounded font-black text-lg hover:bg-slate-900 hover:text-white transition-all flex items-center justify-center gap-3 uppercase tracking-tight"
          >
            <Phone className="w-5 h-5 text-orange-600 group-hover:text-white" />
            (226) 600-6287
          </a>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-200/50 rounded font-bold text-slate-900 text-xs uppercase tracking-widest border border-slate-300">
            <CheckCircle2 className="w-4 h-4 text-orange-600" /> Deck Specialist
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-200/50 rounded font-bold text-slate-900 text-xs uppercase tracking-widest border border-slate-300">
            <CheckCircle2 className="w-4 h-4 text-orange-600" /> Drywall & Painting
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <div className="aspect-[4/5] bg-slate-200 rounded-lg overflow-hidden shadow-[32px_32px_0px_0px_rgba(234,88,12,0.1)] relative border-8 border-white">
          <img 
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop" 
            alt="Custom Deck Construction" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-slate-900/5" />
        </div>
        
        {/* Floating Stat Card */}
        <div className="absolute -bottom-10 -right-10 bg-slate-900 p-8 rounded shadow-2xl hidden lg:block max-w-[280px] border-l-4 border-orange-600">
          <p className="text-3xl font-black text-white mb-2 tracking-tighter">8+</p>
          <p className="text-xs font-black text-orange-500 uppercase tracking-widest mb-4">Five Star Projects</p>
          <p className="text-sm font-medium text-slate-300 leading-snug italic">
            "His work is beautiful. He was punctual, professional, and extremely detail-oriented."
          </p>
          <p className="text-[10px] font-bold text-slate-500 uppercase mt-4">— Ron Rigby</p>
        </div>
      </motion.div>
    </div>
  </section>
);

const ServicesGrid = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="mb-20 text-left">
        <span className="text-orange-600 font-black uppercase tracking-[0.3em] text-xs mb-4 block">Proven Services</span>
        <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter uppercase leading-[0.9]">
          Mastery in <br/><span className="text-slate-300">Every Project.</span>
        </h2>
        <div className="h-2 w-24 bg-orange-600" />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map((service, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -8 }}
            className="p-10 border-4 border-slate-900 bg-white hover:bg-slate-900 hover:text-white transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="h-10 w-10 flex items-center justify-center bg-orange-600 text-white font-black mb-10 rounded">
                {(idx + 1).toString().padStart(2, '0')}
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4 leading-none">{service.title}</h3>
              <p className="text-slate-500 group-hover:text-slate-400 mb-8 text-sm leading-relaxed font-medium">{service.description}</p>
            </div>
            <ul className="space-y-3">
              {service.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-xs font-black uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 bg-orange-600 rounded-full" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24 bg-slate-900 text-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="text-orange-500" />
            <span className="text-orange-500 font-extrabold uppercase tracking-widest text-xs">Customer Reviews</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9]">Verified <br/><span className="text-slate-500">Reputation.</span></h2>
        </div>
        <a 
          href="#" 
          className="text-slate-300 hover:text-white transition-colors flex items-center gap-2 font-black uppercase text-xs tracking-widest pb-3 border-b-4 border-orange-600"
        >
          View 8 Google Reviews <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {testimonials.map((t, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-10 bg-slate-800/30 border border-slate-700/50 rounded flex flex-col justify-between"
          >
            <p className="text-xl text-slate-100 font-medium leading-relaxed mb-8">"{t.text}"</p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded bg-orange-600 flex items-center justify-center font-black text-sm">
                {t.initials}
              </div>
              <div>
                <p className="font-black text-white leading-none mb-1 uppercase tracking-tight">{t.name}</p>
                <div className="flex items-center gap-1">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-orange-500 text-orange-500" />)}
                  <span className="text-[10px] text-slate-500 uppercase font-black ml-2 tracking-widest">{t.date}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const QuoteForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-7">
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter uppercase leading-[0.9]">Start Your <br/><span className="text-orange-600">Home Project.</span></h2>
          <p className="text-xl text-slate-600 mb-12 max-w-xl font-medium leading-relaxed">
            Expert response guaranteed within 24 hours. From major construction to small repairs, we bring high-end craftsmanship to your doorstep.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-white border-2 border-slate-200 rounded group flex flex-col gap-4">
              <div className="w-12 h-12 rounded bg-orange-600 text-white flex items-center justify-center shadow-lg shadow-orange-100 transform group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Direct Line</p>
                <a href="tel:2266006287" className="text-2xl font-black text-slate-900 hover:text-orange-600 transition-colors uppercase tracking-tight">(226) 600-6287</a>
              </div>
            </div>

            <div className="p-8 bg-white border-2 border-slate-200 rounded group flex flex-col gap-4">
              <div className="w-12 h-12 rounded bg-slate-900 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Service Area</p>
                <p className="text-2xl font-black text-slate-900 uppercase tracking-tight">Cambridge, ON</p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-8 border-t-4 border-slate-900 pt-8">
            <div className="flex flex-col">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">OFFICIAL SERVICE PARTNER</p>
              <span className="text-2xl font-black text-slate-900 tracking-tighter italic">HOME DEPOT</span>
            </div>
            <div className="h-10 w-1 bg-slate-200" />
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />)}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white p-10 rounded-2xl shadow-2xl border border-slate-100 relative">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tight">Request Sent</h3>
                <p className="text-slate-600 font-medium">Dean will contact you via phone shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-10 text-orange-600 font-black uppercase text-xs tracking-widest hover:underline"
                >
                  Send another request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-1">Get a Quote</h3>
                  <p className="text-sm font-medium text-slate-500 mb-8 tracking-tight">Same-day response guaranteed.</p>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full bg-slate-50 border-2 border-slate-100 px-5 py-4 rounded focus:outline-none focus:border-orange-600 transition-colors font-bold text-slate-900"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="(555) 555-5555" 
                    className="w-full bg-slate-50 border-2 border-slate-100 px-5 py-4 rounded focus:outline-none focus:border-orange-600 transition-colors font-bold text-slate-900"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Project Type</label>
                  <select className="w-full bg-slate-50 border-2 border-slate-100 px-5 py-4 rounded focus:outline-none focus:border-orange-600 transition-colors appearance-none font-bold text-slate-900">
                    <option>New Deck Construction</option>
                    <option>Deck Repair / Replacement</option>
                    <option>Interior Renovation</option>
                    <option>Handyman Services</option>
                  </select>
                </div>

                <button className="w-full bg-orange-600 text-white py-5 rounded font-black uppercase tracking-widest hover:bg-orange-700 transition-all shadow-xl shadow-orange-100 active:scale-[0.98] mt-4">
                  Send Request Now
                </button>
                <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fully Insured & Licensed Contractor</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-slate-950 text-white py-24">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-3 gap-20 pb-16 border-b border-slate-900">
        <div className="col-span-1">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-orange-600 rounded flex items-center justify-center font-black text-white text-xl">D</div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight leading-none uppercase">DESLANDES</span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-orange-600 uppercase">Construction Inc.</span>
            </div>
          </div>
          <p className="text-slate-500 max-w-sm mb-8 leading-relaxed font-medium">
            Professional construction and handyman services serving Cambridge and the Waterloo Region. Dedicated to high-end quality and military-grade punctuality.
          </p>
          <div className="flex items-center gap-4">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />)}
            <span className="text-xs font-black uppercase tracking-widest text-slate-400">Verified Google Business</span>
          </div>
        </div>

        <div>
          <h4 className="font-black uppercase tracking-widest text-xs text-orange-600 mb-10">Direct Contact</h4>
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-slate-700 mt-1 flex-shrink-0" />
              <div className="text-slate-400 font-medium">
                <p>358 Sekura St</p>
                <p>Cambridge, ON N1R 7W3</p>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-slate-700 flex-shrink-0" />
              <a href="tel:2266006287" className="text-white hover:text-orange-600 transition-colors font-black text-xl tracking-tight uppercase">(226) 600-6287</a>
            </li>
            <li className="flex items-center gap-4">
              <Clock className="w-5 h-5 text-slate-700 flex-shrink-0" />
              <span className="text-slate-400 font-medium uppercase text-xs tracking-widest">7:00 AM - 7:00 PM | Mon-Sun</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-black uppercase tracking-widest text-xs text-orange-600 mb-10">Quick Links</h4>
          <ul className="space-y-4 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
            <li><a href="#" className="hover:text-white transition-colors">Deck Replacement</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Home Renovations</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Handyman Support</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Drywall Mastery</a></li>
          </ul>
        </div>
      </div>
      
      <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-700 text-[10px] font-bold uppercase tracking-widest">
        <p>© {new Date().getFullYear()} Deslandes Construction Inc.</p>
        <div className="flex gap-10">
          <a href="#" className="hover:text-slate-500">Privacy Policy</a>
          <a href="#" className="hover:text-slate-500">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-orange-100 selection:text-orange-900">
      <Navbar />
      <Hero />
      <ServicesGrid />
      <Testimonials />
      <QuoteForm />
      <Footer />
    </div>
  );
}
