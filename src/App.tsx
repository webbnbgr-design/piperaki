/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  Scale, 
  Clock, 
  ShieldCheck, 
  FileText, 
  Users, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Star,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { useState, useEffect } from 'react';

const SERVICES = [
  {
    id: 'pensions',
    title: 'Συντάξεις ΕΦΚΑ',
    description: 'Πιστοποιημένη δικηγόρος από τον ΕΦΚΑ για την ταχεία έκδοση συντάξεων. Μείωση γραφειοκρατίας και άμεση διεκπεραίωση με αξιοπιστία.',
    icon: Clock,
    accent: 'text-brand-accent'
  },
  {
    id: 'divorce',
    title: 'Διαζύγια & Οικογενειακό',
    description: 'Εξειδίκευση σε συναινετικά και κατ\' αντιδικία διαζύγια, θέματα επιμέλειας και διατροφής με σεβασμό στην οικογένεια.',
    icon: Users,
    accent: 'text-brand-accent'
  },
  {
    id: 'leases',
    title: 'Μισθώσεις (Ενοικιοστάσιο)',
    description: 'Ολοκληρωμένη νομική κάλυψη για μισθωτικές διαφορές, συμβόλαια και εξώσεις. Διεκπεραίωση "με ένα κλικ".',
    icon: FileText,
    accent: 'text-brand-accent'
  },
  {
    id: 'inheritance',
    title: 'Κληρονομικά Θέματα',
    description: 'Διαχείριση κληρονομικών υποθέσεων, αποδοχές κληρονομιάς και διευθέτηση διαφορών με ταχύτητα και εγκυρότητα.',
    icon: Scale,
    accent: 'text-brand-accent'
  }
];

const TESTIMONIALS = [
  {
    name: 'Γιώργος Π.',
    text: 'Η κα Πιπεράκη εξέδωσε τη σύνταξή μου σε χρόνο ρεκόρ. Επαγγελματισμός και βαθιά γνώση του συστήματος.',
    rating: 5
  },
  {
    name: 'Ελένη Κ.',
    text: 'Αξιόπιστη συνεργασία σε ένα δύσκολο κληρονομικό θέμα. Την προτείνω ανεπιφύλακτα.',
    rating: 5
  },
  {
    name: 'Δημήτρης Μ.',
    text: 'Άμεση εξυπηρέτηση και καθαρές απαντήσεις. Ο επαγγελματισμός της είναι υποδειγματικός.',
    rating: 5
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg font-sans text-brand-primary selection:bg-brand-accent selection:text-white">
      {/* Top Bar Label */}
      <div className="bg-brand-primary text-[9px] uppercase tracking-[0.4em] text-white/50 py-2 text-center border-b border-white/10 font-bold">
        Πιστοποιημένο Δικηγορικό Γραφείο • Νέο Ηράκλειο Αθήνα
      </div>

      {/* Navigation */}
      <nav className={`sticky top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-xl py-4' : 'bg-white border-b border-brand-primary/5 py-8'}`}>
        <div className="max-w-7xl mx-auto px-10 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="serif text-2xl font-black tracking-tight uppercase leading-none">Μ. Πιπεράκη</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-brand-accent font-bold mt-1">Νομικές Υπηρεσίες</span>
          </div>

          <div className="hidden md:flex gap-12 items-center text-[11px] font-bold uppercase tracking-[0.2em] text-brand-primary/70">
            <a href="#home" className="hover:text-brand-accent transition-colors">Αρχική</a>
            <a href="#services" className="hover:text-brand-accent transition-colors">Υπηρεσίες</a>
            <a href="#pensions" className="hover:text-brand-accent transition-colors">ΕΦΚΑ</a>
            <a href="#contact" className="hover:text-brand-accent transition-colors">Επικοινωνία</a>
            <div className="w-px h-4 bg-brand-primary/10" />
            <a href="tel:+302102837589" className="text-brand-accent hover:brightness-110 transition-all">
              210 283 7589
            </a>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
            <Menu className="w-6 h-6 text-brand-primary" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 bg-brand-primary z-[60] flex flex-col p-12 text-white"
          >
            <div className="flex justify-end mb-20">
              <button onClick={() => setIsMenuOpen(false)}><X className="w-10 h-10" /></button>
            </div>
            <div className="flex flex-col gap-10 text-4xl serif font-bold">
              <a href="#home" onClick={() => setIsMenuOpen(false)}>Αρχική</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)}>Υπηρεσίες</a>
              <a href="#pensions" onClick={() => setIsMenuOpen(false)}>ΕΦΚΑ</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>Επικοινωνία</a>
            </div>
            <div className="mt-auto border-t border-white/10 pt-10">
              <p className="text-brand-accent text-sm uppercase tracking-widest font-bold mb-4">Άμεση Συμβουλή</p>
              <a href="tel:+302102837589" className="text-3xl font-bold">210 283 7589</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative pt-20 pb-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-10 grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <div className="w-16 h-1 bg-brand-accent mb-12" />
            <h1 className="serif text-5xl md:text-7xl leading-[0.95] mb-12 text-brand-primary font-black uppercase">
              Ταχύτητα. <br/>Ακρίβεια. <br/><span className="text-brand-accent">Αριστεία.</span>
            </h1>
            <p className="text-xl text-brand-primary/60 max-w-lg mb-16 leading-relaxed font-medium">
              Πιστοποιημένη έκδοση συντάξεων ΕΦΚΑ και εξειδικευμένη νομική εκπροσώπηση στο Αστικό Δίκαιο. Εμπειρία που χτίζει εμπιστοσύνη στο Νέο Ηράκλειο.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <a href="#contact" className="bg-brand-primary text-white text-center px-12 py-6 rounded-sm font-bold text-xs uppercase tracking-[0.3em] hover:bg-brand-accent transition-all duration-500">
                Προγραμματισμός Ραντεβού
              </a>
              <a href="#services" className="border border-brand-primary/10 text-brand-primary text-center px-12 py-6 rounded-sm font-bold text-xs uppercase tracking-[0.3em] hover:border-brand-accent transition-all duration-500">
                Οι Υπηρεσίες μας
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="aspect-[4/5] bg-brand-bg relative overflow-hidden group border border-brand-primary/5">
              <img 
                src="https://picsum.photos/seed/office-interior-dark/1200/1500" 
                alt="Δικηγορικό Γραφείο" 
                className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-[24px] border-white pointer-events-none" />
              <div className="absolute top-40 -left-12 bg-brand-primary text-white p-10 px-8 vertical-rl transform rotate-180 text-[10px] font-bold uppercase tracking-[0.4em]">
                ΝΕΟ ΗΡΑΚΛΕΙΟ ΑΘΗΝΑ
              </div>
            </div>
            
            <div className="absolute -bottom-10 -right-10 bg-white p-12 shadow-2xl border border-brand-primary/5">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-accent text-brand-accent" />
                ))}
              </div>
              <p className="text-2xl font-bold uppercase tracking-tighter text-brand-primary">5.0 ΑΞΙΟΛΟΓΗΣΗ</p>
              <div className="h-px w-full bg-brand-primary/10 my-4" />
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Ικανοποίηση Πελατών</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Divider */}
      <div className="bg-brand-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-10 grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { label: 'Κερδισμένες Υποθέσεις', value: '98%' },
            { label: 'Έτη Εμπειρίας', value: '15+' },
            { label: 'Χρόνος Αναμονής', value: '-60%' },
            { label: 'Αξιολόγηση', value: '5.0' }
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <p className="text-brand-accent text-4xl font-black serif mb-2 group-hover:scale-110 transition-transform">{stat.value}</p>
              <p className="text-[9px] uppercase tracking-[0.3em] font-bold opacity-40">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* EFKA Section - The Professional Edge */}
      <section id="pensions" className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-10">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
            <div className="relative group">
              <div className="absolute -top-12 -left-12 w-48 h-48 border border-brand-accent opacity-20 group-hover:translate-x-4 group-hover:translate-y-4 transition-transform" />
              <div className="relative aspect-video bg-brand-bg overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/vintage-book-legal/1200/800" 
                  alt="Νομικό Βιβλίο" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-brand-accent text-xs font-bold uppercase tracking-[0.4em] mb-12">Πιστοποιημένη Πρακτική</p>
              <h2 className="serif text-5xl md:text-6xl mb-12 text-brand-primary font-black uppercase leading-tight">Ψηφιακή <br/>Ενσωμάτωση ΕΦΚΑ</h2>
              <p className="text-xl leading-relaxed text-brand-primary/60 mb-12 font-medium">
                Η ψηφιακή πιστοποίηση από τον ΕΦΚΑ μας επιτρέπει την άμεση πρόσβαση στα συστήματα, μειώνοντας δραστικά την αναμονή για την έκδοση της σύνταξής σας.
              </p>
              
              <div className="grid gap-8">
                {[
                  'Μείωση γραφειοκρατίας κατά 70%',
                  'Πιστοποιημένη νομική εγκυρότητα',
                  'Ακριβής ψηφιακός υπολογισμός'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-6 group">
                    <div className="w-12 h-px bg-brand-accent group-hover:w-20 transition-all" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-primary">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services - Grid of Excellence */}
      <section id="services" className="py-40 bg-brand-bg border-y border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-10">
          <div className="flex justify-between items-end mb-24">
            <h2 className="serif text-5xl md:text-7xl text-brand-primary font-black uppercase">Τομείς <br/>Δράσης</h2>
            <div className="hidden md:block w-32 h-[1px] bg-brand-primary/20 mb-6" />
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-brand-primary/10 border border-brand-primary/10 shadow-2xl">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={service.id}
                className="prestige-card group"
              >
                <div className="flex justify-between items-start mb-16">
                  <div className="text-brand-accent">
                    <service.icon className="w-14 h-14" />
                  </div>
                  <span className="text-[10px] font-bold text-brand-primary/20 group-hover:text-brand-accent transition-colors">0{index + 1}</span>
                </div>
                <h3 className="serif text-4xl mb-8 text-brand-primary font-bold uppercase tracking-tight">{service.title}</h3>
                <p className="text-brand-primary/50 leading-relaxed text-lg mb-12 italic">"{service.description}"</p>
                <div className="flex items-center gap-4 text-brand-accent opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 uppercase text-[10px] font-bold tracking-[0.3em]">
                  Δείτε Περισσότερα <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact - The Final Seal */}
      <section id="contact" className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-10">
          <div className="bg-brand-primary text-white grid lg:grid-cols-12 overflow-hidden shadow-2xl">
            <div className="lg:col-span-7 p-16 md:p-24 border-r border-white/5">
              <p className="text-brand-accent text-xs font-bold uppercase tracking-[0.4em] mb-12">Άμεση Ανταπόκριση</p>
              <h2 className="serif text-6xl md:text-8xl mb-16 font-black uppercase">Επικοινωνία</h2>
              
              <div className="grid sm:grid-cols-2 gap-16 mb-20">
                <div>
                  <h4 className="text-[9px] uppercase tracking-[0.4em] text-white/40 font-bold mb-6">Τοποθεσία</h4>
                  <p className="text-xl serif font-bold">Πίνδου 21, Νέο Ηράκλειο <br/>141 22, Αθήνα</p>
                </div>
                <div>
                  <h4 className="text-[9px] uppercase tracking-[0.4em] text-white/40 font-bold mb-6">Καλέστε απευθείας</h4>
                  <p className="text-3xl font-black text-brand-accent leading-none">210 283 7589</p>
                  <p className="text-xl font-bold mt-2 opacity-60">6940000000</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-8">
                <a href="tel:+302102837589" className="bg-brand-accent text-brand-primary px-16 py-8 text-center font-black uppercase text-[11px] tracking-[0.4em] hover:brightness-110 transition-all">
                  Άμεση Κλήση
                </a>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="border border-white/20 px-16 py-8 text-center font-black uppercase text-[11px] tracking-[0.4em] hover:bg-white hover:text-brand-primary transition-all">
                  Οδηγίες Χάρτη
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-5 h-[500px] lg:h-auto bg-[#1a1a1a] grayscale hover:grayscale-0 transition-all duration-1000 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3141.5!2d23.7!3d38.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDAwJzAwLjAiTiAyM8KwNDInMDAuMCJF!5e0!3m2!1sel!2sgr!4v1" 
                className="w-full h-full border-0 absolute inset-0 opacity-40 hover:opacity-100 transition-opacity"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Professional Baseline */}
      <footer className="py-24 bg-white border-t border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div>
              <div className="serif text-3xl font-black uppercase mb-2">Πιπεράκη</div>
              <p className="text-[9px] uppercase tracking-[0.5em] font-bold opacity-30">Αριστεία στη Νομική Πρακτική</p>
            </div>
            
            <div className="flex gap-12 text-[9px] font-black uppercase tracking-[0.4em] opacity-30">
              <a href="#services" className="hover:opacity-100 border-b border-transparent hover:border-brand-accent transition-all">Υπηρεσίες</a>
              <a href="#contact" className="hover:opacity-100 border-b border-transparent hover:border-brand-accent transition-all">Επικοινωνία</a>
              <a href="#pensions" className="hover:opacity-100 border-b border-transparent hover:border-brand-accent transition-all">ΕΦΚΑ</a>
            </div>
            
            <div className="text-[10px] font-bold opacity-20 uppercase tracking-widest italic select-none">
              Ίδρυση 2009. Νομικός Σύμβουλος Νέο Ηράκλειο.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
