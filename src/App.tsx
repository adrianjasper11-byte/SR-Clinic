/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Heart, 
  Activity, 
  Menu, 
  X,
  Star,
  Home,
  UserPlus,
  Droplets,
  Accessibility
} from "lucide-react";
import { useState, useEffect } from "react";

const WHATSAPP_NUMBER = "919940736875";
const PHONE_NUMBER = "+91 99407 36875";
const ADDRESS = "Adhanur Main Rd, Vardhaman Nagar, Velan Nagar, Guduvanchery, Adhanur, Tamil Nadu 603202";

const services = [
  { icon: Clock, name: "24 Hours Clinic", desc: "Round-the-clock medical assistance and consultation for all your urgent health needs." },
  { icon: Home, name: "Home Visit - Doctor", desc: "Experienced doctors available for home consultations, bringing quality care to your doorstep." },
  { icon: UserPlus, name: "Home Care Nurses", desc: "Trained nursing professionals available for personalized care and recovery assistance at home." },
  { icon: Droplets, name: "Home Blood Collection", desc: "Hassle-free, safe, and professional blood sample collection services from the comfort of your home." },
  { icon: Accessibility, name: "Physiotherapy", desc: "Dedicated physiotherapy services aimed at restoring your mobility and strength." },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-brand-offwhite/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-teal rounded-full flex items-center justify-center text-white font-bold text-xl serif">S</div>
          <span className="text-xl font-semibold tracking-tight text-brand-ink hidden sm:block">SR CLINIC</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-brand-ink/70">
          <a href="#about" className="hover:text-brand-gold transition-colors">About</a>
          <a href="#services" className="hover:text-brand-gold transition-colors">Services</a>
          <a href="#contact" className="hover:text-brand-gold transition-colors">Contact</a>
          <a 
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I would like to book an appointment.`}
            className="bg-brand-teal text-white px-6 py-2.5 rounded-full hover:bg-brand-teal/90 transition-all flex items-center gap-2"
          >
            Book Appointment
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-brand-ink">
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-offwhite border-b border-brand-ink/10"
          >
            <div className="flex flex-col p-6 gap-4 text-center">
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="py-2 text-lg serif">About Us</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="py-2 text-lg serif">Services</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="py-2 text-lg serif">Contact</a>
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                className="bg-brand-teal text-white py-3 rounded-xl flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const WhatsAppFloat = () => (
  <motion.a 
    href={`https://wa.me/${WHATSAPP_NUMBER}`}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    whileHover={{ scale: 1.1 }}
    className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
    title="Chat with us"
  >
    <MessageCircle size={32} />
  </motion.a>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppFloat />

      {/* Hero Section */}
      <header className="relative min-h-screen pt-32 pb-12 flex items-center justify-center bg-brand-offwhite">
        <div className="max-w-4xl mx-auto px-6 h-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img 
              src="https://lh3.googleusercontent.com/d/1QY_Zif1JFxJpD-Q5ilMfRN7PHJEILkG2" 
              alt="SR Clinic Banner"
              className="w-full h-auto object-contain rounded-[2rem] shadow-2xl border border-white/20"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </header>

      {/* Quick Mission & CTA */}
      <section className="bg-brand-ink py-16 text-brand-offwhite relative z-10 -mt-10 mx-6 rounded-3xl shadow-2xl max-w-7xl lg:mx-auto">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl serif mb-6">Your Health, <span className="italic">Our Priority.</span></h2>
            <p className="text-brand-offwhite/70 font-light mb-10 text-lg">
              "At Your Doorstep" — SR Clinic provides professional 24/7 primary care, home visits, and diagnostics for your family's well-being.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#services" 
                className="bg-brand-teal text-white px-10 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-brand-teal/90 transition-all text-center font-bold"
              >
                Explore Services
              </a>
              <a 
                href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
                className="border border-white/20 px-10 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-white hover:text-brand-ink transition-all flex items-center justify-center gap-2"
              >
                <Phone size={18} /> Emergency Call
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-brand-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-brand-gold block mb-4">Our Services</span>
            <h2 className="text-4xl md:text-6xl serif font-light leading-tight">Healthcare Designed For Your Convenience</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-10 bg-white rounded-3xl border border-brand-ink/5 hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-brand-teal/10 rounded-2xl flex items-center justify-center text-brand-teal mb-8">
                  <service.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl serif mb-4">{service.name}</h3>
                <p className="text-sm text-brand-ink/60 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* About & Gallery */}
      <section id="about" className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="aspect-[4/5] overflow-hidden rounded-[4rem] relative z-20 shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000" 
                  alt="Doctor care" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute top-10 -right-10 w-full h-full border-2 border-brand-teal/20 rounded-[4rem] z-10 hidden md:block" />
              <div className="absolute -bottom-6 -left-6 bg-brand-teal text-white p-8 rounded-3xl z-30 shadow-xl max-w-[200px]">
                <div className="text-3xl serif mb-2">24/7</div>
                <div className="text-[10px] uppercase tracking-widest opacity-80">Round the clock emergency support</div>
              </div>
            </div>

            <div>
              <span className="text-xs uppercase tracking-[0.3em] font-bold text-brand-gold block mb-6">About the Clinic</span>
              <h2 className="text-4xl md:text-5xl serif font-light leading-tight mb-8 text-brand-ink">A Legacy of Care and Clinical Excellence</h2>
              <div className="space-y-6 text-brand-ink/70 leading-relaxed font-light">
                <p>Located in the heart of Guduvanchery, SR Clinic has been a beacon of hope for thousands of families since its inception. We believe that everyone deserves high-quality, affordable healthcare.</p>
                <p>We are committed to providing comprehensive primary care, including routine check-ups, diagnostic consultations, and effective management of acute and chronic health conditions for patients of all ages.</p>
              </div>
              <div className="mt-12 grid grid-cols-2 gap-8 py-8 border-y border-brand-ink/5">
                <div>
                  <div className="text-sm font-bold flex items-center gap-2 mb-2"><Heart size={16} className="text-brand-gold" /> Personalized Care</div>
                  <p className="text-xs opacity-60">Focusing on your unique health needs and well-being.</p>
                </div>
                <div>
                  <div className="text-sm font-bold flex items-center gap-2 mb-2"><Activity size={16} className="text-brand-gold" /> Preventive Health</div>
                  <p className="text-xs opacity-60">Regular screenings and proactive health management.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-brand-teal text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] font-medium opacity-60 block mb-10">Patient Stories</span>
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex justify-center gap-1 mb-6 text-brand-gold">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-2xl md:text-4xl serif italic leading-relaxed mb-10">
                "The doctors at SR Clinic are not only experts but also incredibly kind. They provided effective treatment for my recurring fever and persistent cough, helping me recover swiftly. Truly grateful for their care."
              </p>
              <div className="uppercase tracking-[0.2em] text-xs font-bold">— Rajesh Kumar, Adhanur</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact & Map */}
      <section id="contact" className="py-32 bg-brand-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl serif mb-10">Reach Out to Us</h2>
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-brand-gold shadow-sm flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest opacity-50 mb-2">Location</div>
                    <p className="text-brand-ink/80 text-lg leading-snug">{ADDRESS}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-brand-gold shadow-sm flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest opacity-50 mb-2">Phone</div>
                    <p className="text-brand-ink/80 text-xl font-medium">{PHONE_NUMBER}</p>
                    <p className="text-brand-ink/50 text-sm mt-1">Available 24/7 for Emergencies</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-brand-gold shadow-sm flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest opacity-50 mb-2">Visiting Hours</div>
                    <p className="text-brand-ink/80 text-lg">Daily: 09:00 AM — 09:00 PM</p>
                    <p className="text-brand-ink/50 text-sm mt-1">OPD and Diagnostics available during day time.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-16">
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  className="inline-flex items-center gap-4 bg-[#25D366] text-white px-10 py-5 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  <MessageCircle size={24} />
                  Connect on WhatsApp
                </a>
              </div>
            </div>

            <div className="h-[500px] bg-white rounded-3xl overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15560.010214873733!2d80.05739343336442!3d12.8315194165384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f44234057885%3A0x6d900fd7270b2ba!2zSlBTIE11bHRpc3BlY2lhbGl0eSBIb3NwaXRhbA!5e0!3m2!1sen!2sin!4v1713420000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-brand-ink text-brand-offwhite/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
            <div>
              <h2 className="text-2xl serif text-white mb-2">SR CLINIC</h2>
              <p className="text-sm opacity-50">© 2026 SR Clinic. All rights reserved.</p>
            </div>
            <div className="flex gap-8 text-xs uppercase tracking-widest font-bold">
              <a href="#" className="hover:text-brand-gold">Home</a>
              <a href="#about" className="hover:text-brand-gold">About</a>
              <a href="#services" className="hover:text-brand-gold">Services</a>
              <a href="#contact" className="hover:text-brand-gold">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
