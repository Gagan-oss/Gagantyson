import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Image as ImageIcon, 
  Video, 
  Send, 
  User, 
  LogOut, 
  ChevronRight, 
  ExternalLink, 
  CheckCircle2, 
  Zap, 
  Layout, 
  Layers,
  Smartphone, 
  Monitor, 
  Sparkles,
  ArrowRight,
  Menu,
  X,
  Loader2,
  Search,
  Maximize2,
  Type
} from 'lucide-react';
import { auth, signInWithGoogle, logout, db } from './lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { GoogleGenAI, ThinkingLevel, Modality } from "@google/genai";
import ReactMarkdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// AI Service Initialization
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'image' | 'video'>('chat');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsubscribe();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans selection:bg-green-500/30 overflow-x-hidden">
      {/* Premium Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Base Gradient */}
        <div className="absolute inset-0 bg-[#020617]" />
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-grid opacity-20" />

        {/* Dynamic Glows */}
        <div 
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 blur-[120px] rounded-full animate-[pulse-glow_8s_infinite]" 
        />
        <div 
          className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-green-500/10 blur-[150px] rounded-full animate-[pulse-glow_12s_infinite_reverse]" 
        />
        <div 
          className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-emerald-500/10 blur-[100px] rounded-full animate-[float_15s_infinite]" 
        />

        {/* Floating Particles (Abstract Shapes) */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full animate-[float_20s_infinite]"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${i * 2}s`,
                opacity: Math.random() * 0.5 + 0.2
              }}
            />
          ))}
        </div>

        {/* Glassmorphism Layers */}
        <div className="absolute top-[20%] left-[5%] w-64 h-64 bg-white/[0.01] border border-white/5 backdrop-blur-3xl rounded-full rotate-12 animate-[drift_30s_linear_infinite]" />
        <div className="absolute bottom-[15%] right-[10%] w-96 h-96 bg-white/[0.01] border border-white/5 backdrop-blur-3xl rounded-full -rotate-12 animate-[drift_40s_linear_infinite_reverse]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#020617]/60 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
              <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/20">
                <Sparkles className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-bold tracking-tight">GAGAN<span className="text-green-400"> PORTFOLIO</span></span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {['About', 'Services', 'Portfolio', 'AI Demo', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                  className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
                >
                  {item}
                </button>
              ))}
              {user ? (
                <div className="flex items-center gap-4 pl-4 border-l border-white/10">
                  <img src={user.photoURL || ''} alt="" className="w-8 h-8 rounded-full border border-white/20" />
                  <button onClick={logout} className="text-sm font-medium text-red-400 hover:text-red-300">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={signInWithGoogle}
                  className="bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium transition-all border border-white/10 flex items-center gap-2"
                >
                  <User className="w-4 h-4" />
                  Sign In
                </button>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#020617]/95 backdrop-blur-2xl pt-20 px-4 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {['About', 'Services', 'Portfolio', 'AI Demo', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                  className="text-2xl font-bold text-left"
                >
                  {item}
                </button>
              ))}
              <div className="pt-6 border-t border-white/10">
                {user ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={user.photoURL || ''} alt="" className="w-10 h-10 rounded-full" />
                      <span className="font-medium">{user.displayName}</span>
                    </div>
                    <button onClick={logout} className="text-red-400">Logout</button>
                  </div>
                ) : (
                  <button
                    onClick={signInWithGoogle}
                    className="w-full bg-green-500 text-black py-4 rounded-xl font-bold"
                  >
                    Sign In with Google
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        {/* Hero Section */}
        <section id="hero" className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="max-w-4xl mx-auto mb-12 relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-blue-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition duration-1000"></div>
                <div className="relative z-10 aspect-[16/9] w-full rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 bg-white flex flex-col p-8 md:p-12 text-black text-left font-sans">
                  {/* Crumpled Paper Background */}
                  <img 
                    src="https://images.unsplash.com/photo-1586075010923-2dd45a94c269?q=80&w=2000&auto=format&fit=crop" 
                    alt="" 
                    className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Content Overlay */}
                  <div className="relative z-10 h-full flex flex-col">
                    <div className="space-y-1">
                      <div className="text-[10px] md:text-sm font-bold uppercase tracking-tighter opacity-80">About me:</div>
                      <div className="text-[10px] md:text-sm font-medium leading-tight max-w-2xl opacity-80">
                        Worked on freelance projects including logo design, social media creatives, and AI chatbot & voice receptionist systems.
                      </div>
                    </div>

                    <div className="mt-auto mb-auto">
                      <h2 className="text-7xl md:text-[10rem] font-black tracking-tighter leading-[0.8] mb-2">Portfolio.</h2>
                      <div className="text-2xl md:text-5xl font-bold tracking-tight ml-1">Gagan</div>
                    </div>

                    <div className="mt-auto">
                      <div className="text-[10px] md:text-sm font-bold opacity-60 uppercase tracking-widest">Gagantyson</div>
                    </div>
                  </div>
                </div>
              </div>
              <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 leading-[1]">
                I Help Businesses Get More <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-emerald-400 to-blue-500 animate-gradient">
                  Customers with AI Automation
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
                From high-converting branding to AI systems that handle customer inquiries and bookings automatically. Save time and increase revenue.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => scrollToSection('portfolio')}
                  className="w-full sm:w-auto px-8 py-4 bg-green-500 hover:bg-green-400 text-black font-bold rounded-xl transition-all shadow-lg shadow-green-500/20 flex items-center justify-center gap-2"
                >
                  View My Work
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  Get Free Demo
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest mb-6">
                  The Creator
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">About Me</h2>
                <p className="text-gray-400 text-xl leading-relaxed mb-12 font-light">
                  Hi, I’m Gagan. I create high-converting designs and AI systems that help businesses attract and convert more customers. I focus on simple, effective solutions that save time and increase revenue.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left max-w-2xl mx-auto">
                  {[
                    "5+ Years Experience",
                    "AI Specialist",
                    "Conversion Expert",
                    "Custom Solutions"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      <span className="font-medium text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest mb-4">
                Expertise
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Services</h2>
              <p className="text-gray-400 text-xl font-light">Comprehensive solutions for your digital presence</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Design Services */}
              <div className="space-y-8">
                <h3 className="text-2xl font-bold flex items-center gap-3">
                  <Layout className="w-6 h-6 text-green-400" />
                  Design Services
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { name: "Logo Design", icon: Sparkles },
                    { name: "Banner Design", icon: Monitor },
                    { name: "Posters & Creatives", icon: ImageIcon },
                    { name: "Landing Page", icon: Smartphone }
                  ].map((service) => (
                    <div key={service.name} className="glass-card p-8 rounded-3xl hover:border-green-500/30 transition-all group cursor-default">
                      <service.icon className="w-10 h-10 text-green-400 mb-6 group-hover:scale-110 transition-transform" />
                      <div className="font-bold text-lg">{service.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Services */}
              <div className="space-y-8">
                <h3 className="text-2xl font-bold flex items-center gap-3">
                  <Zap className="w-6 h-6 text-green-400" />
                  AI Automation Services
                </h3>
                <div className="grid grid-cols-1 gap-6">
                  {[
                    { name: "AI Voice Receptionist", desc: "Never miss a call with intelligent voice AI" },
                    { name: "Chat Automation", desc: "Instagram & WhatsApp automation for leads" },
                    { name: "Booking System", desc: "Automated lead capture & scheduling" }
                  ].map((service) => (
                    <div key={service.name} className="glass-card p-8 rounded-3xl hover:border-green-500/30 transition-all flex items-center gap-8 group cursor-default">
                      <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 group-hover:bg-green-500 group-hover:text-black transition-all">
                        <Zap className="w-8 h-8" />
                      </div>
                      <div>
                        <div className="font-bold text-xl mb-2">{service.name}</div>
                        <div className="text-gray-400 font-light">{service.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Playground Section */}
        <section id="ai-demo" className="py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest mb-4">
                Interactive
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">AI System Demo</h2>
              <p className="text-gray-400 text-xl font-light">Experience the power of AI automation first-hand</p>
            </div>

            <div className="glass-card rounded-[2.5rem] overflow-hidden shadow-2xl">
              <div className="flex border-b border-white/5">
                {[
                  { id: 'chat', label: 'AI Assistant', icon: MessageSquare },
                  { id: 'image', label: 'Image Gen', icon: ImageIcon },
                  { id: 'video', label: 'Video Analysis', icon: Video }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={cn(
                      "flex-1 py-6 flex items-center justify-center gap-3 font-bold transition-all text-sm uppercase tracking-widest",
                      activeTab === tab.id ? "bg-green-500 text-black" : "hover:bg-white/5 text-gray-400"
                    )}
                  >
                    <tab.icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-10 min-h-[600px] bg-[#020617]/40">
                {activeTab === 'chat' && <AIChatDemo />}
                {activeTab === 'image' && <AIImageDemo />}
                {activeTab === 'video' && <AIVideoDemo />}
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-20">
              <div className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest mb-4">
                Portfolio
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">My Work</h2>
              <p className="text-gray-400 text-xl font-light">Explore my design and automation projects</p>
            </div>

            <div className="grid sm:grid-cols-1 lg:grid-cols-1 max-w-4xl mx-auto gap-12">
              {[
                { 
                  title: "AI Receptionist for ZEKE'S CAFE", 
                  category: "AI Automation", 
                  img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2000&auto=format&fit=crop",
                  desc: "A custom AI voice and chat receptionist system built for Zeke's Cafe to handle reservations, customer inquiries, and automated bookings 24/7.",
                  link: "https://drive.google.com/file/d/1twTXaDMTBUfTpVBQrcL3ZkEAoBV9WIXs/view?usp=sharing"
                },
                { 
                  title: "Carousel Post", 
                  category: "Social Media Design", 
                  img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2000&auto=format&fit=crop",
                  desc: "High-converting social media carousel designs tailored for maximum engagement and brand growth. Click to view my design process and samples.",
                  link: "https://drive.google.com/file/d/12ViB18HQ-9sKG3uHyH6ND6MGZ4wylvKS/view?usp=sharing"
                },
                { 
                  title: "Logo, Flyers & Banners", 
                  category: "Graphic Design", 
                  img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2000&auto=format&fit=crop",
                  desc: "Professional branding assets including custom logos, eye-catching flyers, and high-impact banners designed to elevate your brand identity.",
                  link: "https://drive.google.com/file/d/1pgzupWB1AUi_grlSyrjuDd-F5s9SAyfZ/view?usp=sharing"
                }
              ].map((project) => (
                <motion.a
                  key={project.title}
                  href={project.link}
                  target="_blank"
                  whileHover={{ y: -10 }}
                  className="group relative aspect-video rounded-[3rem] overflow-hidden glass-card border border-white/10 block cursor-pointer"
                >
                  <img src={project.img} alt={project.title} className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-all duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent p-12 flex flex-col justify-end">
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-sm font-bold text-green-400 uppercase tracking-[0.3em] mb-4">{project.category}</div>
                        <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{project.title}</h3>
                        <p className="text-gray-300 text-lg font-light max-w-2xl leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                          {project.desc}
                        </p>
                      </div>
                      <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                        <ExternalLink className="w-8 h-8" />
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Instructions Section */}
            <div className="mt-24 max-w-4xl mx-auto">
              <div className="glass-card p-12 rounded-[3rem] border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 blur-3xl rounded-full -mr-16 -mt-16" />
                <h3 className="text-3xl font-bold mb-8 flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20">
                    <Sparkles className="w-6 h-6 text-black" />
                  </div>
                  How to Get Started
                </h3>
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { step: "01", title: "Select Service", desc: "Choose the service you need from the contact form below." },
                    { step: "02", title: "Share Details", desc: "Tell me about your brand goals and project requirements." },
                    { step: "03", title: "Get Results", desc: "Receive high-quality designs or AI systems in record time." }
                  ].map((item) => (
                    <div key={item.step} className="space-y-4">
                      <div className="text-4xl font-black text-white/10 tracking-tighter">{item.step}</div>
                      <h4 className="text-xl font-bold text-green-400">{item.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed font-light">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-card p-12 md:p-20 rounded-[3rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-green-500/5 to-transparent pointer-events-none" />
              
              <div className="grid md:grid-cols-2 gap-20 relative z-10">
                <div>
                  <div className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest mb-6">
                    Contact
                  </div>
                  <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter leading-tight">Let's Work <br />Together 🚀</h2>
                  <p className="text-gray-400 text-xl mb-12 font-light leading-relaxed">
                    Ready to automate your business and get more customers? Send me a message and let's discuss your project.
                  </p>
                  
                  <div className="space-y-8">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 glass-card">
                        <MessageSquare className="w-8 h-8" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">WhatsApp</div>
                        <div className="text-xl font-bold">+91 63609 12171</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 glass-card">
                        <User className="w-8 h-8" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Email</div>
                        <div className="text-xl font-bold">gagantyson2@gmail.com</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-16 flex flex-wrap gap-6">
                    <a href="https://wa.me/916360912171" target="_blank" className="px-10 py-5 bg-[#25D366] hover:bg-[#22c35e] text-white font-bold rounded-2xl transition-all flex items-center gap-3 shadow-xl shadow-green-500/20">
                      Message on WhatsApp
                    </a>
                    <a href="https://gagantyson.gumroad.com/" target="_blank" className="px-10 py-5 glass-card hover:bg-white/10 text-white font-bold rounded-2xl transition-all">
                      Gumroad Store
                    </a>
                  </div>
                </div>

                <div className="bg-[#020617]/60 backdrop-blur-2xl border border-white/5 p-10 rounded-[2.5rem] shadow-2xl">
                  <InquiryForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 text-center relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/20">
              <Sparkles className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-bold tracking-tight">GAGAN<span className="text-green-400"> PORTFOLIO</span></span>
          </div>
          <p className="text-gray-500 text-sm font-light tracking-widest uppercase">
            © {new Date().getFullYear()} Gagan Portfolio. Crafted with Precision.
          </p>
        </div>
      </footer>
    </div>
  );
}

// --- AI Chat Demo Component ---
function AIChatDemo() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Hi! I'm Gagan's AI assistant. How can I help you grow your business today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: "You are an AI assistant for Gagan's portfolio. Gagan is a designer and AI automation expert. You help potential clients understand his services (Logo, Banner, AI Voice Receptionist, Chat Automation, Booking Systems). Be professional, helpful, and encourage them to book a demo. Use Google Search grounding for up-to-date info if needed.",
          tools: [{ googleSearch: {} }],
        },
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || "I'm sorry, I couldn't process that." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: "Error connecting to AI. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[500px]">
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2 custom-scrollbar">
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
            <div className={cn(
              "max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed",
              msg.role === 'user' ? "bg-green-500 text-black font-medium" : "bg-white/5 border border-white/10 text-gray-300"
            )}>
              <ReactMarkdown>{msg.text}</ReactMarkdown>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <Loader2 className="w-4 h-4 animate-spin text-green-400" />
            </div>
          </div>
        )}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask about AI automation or design..."
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500/50 transition-all"
        />
        <button
          onClick={handleSend}
          disabled={isLoading}
          className="p-3 bg-green-500 text-black rounded-xl hover:bg-green-400 transition-all disabled:opacity-50"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

// --- AI Image Demo Component ---
function AIImageDemo() {
  const [prompt, setPrompt] = useState("");
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [imageSize, setImageSize] = useState("1K");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim() || isLoading) return;
    setIsLoading(true);
    setGeneratedImage(null);

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: { parts: [{ text: prompt }] },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio as any,
            imageSize: imageSize as any
          }
        },
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setGeneratedImage(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (error) {
      console.error(error);
      alert("Error generating image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A futuristic logo for an AI company, minimalist, green and black..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500/50 transition-all h-32 resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Aspect Ratio</label>
              <select
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none"
              >
                {["1:1", "3:4", "4:3", "9:16", "16:9", "21:9"].map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Quality</label>
              <select
                value={imageSize}
                onChange={(e) => setImageSize(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none"
              >
                {["512px", "1K", "2K", "4K"].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full py-4 bg-green-500 text-black font-bold rounded-xl hover:bg-green-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            Generate Design Concept
          </button>
        </div>

        <div className="aspect-square rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden relative">
          {generatedImage ? (
            <img src={generatedImage} alt="Generated" className="w-full h-full object-contain" />
          ) : (
            <div className="text-center p-8">
              <ImageIcon className="w-12 h-12 text-white/10 mx-auto mb-4" />
              <p className="text-gray-500 text-sm">Your AI-generated design will appear here</p>
            </div>
          )}
          {isLoading && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin text-green-400 mx-auto mb-2" />
                <p className="text-sm font-bold">Imagining...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- AI Video Demo Component ---
function AIVideoDemo() {
  const [videoUrl, setVideoUrl] = useState("");
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!videoUrl.trim() || isLoading) return;
    setIsLoading(true);
    setAnalysis(null);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `Analyze this video content and explain how it could be improved with better design or AI automation: ${videoUrl}`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH }
        }
      });
      setAnalysis(response.text || "No analysis available.");
    } catch (error) {
      console.error(error);
      alert("Error analyzing video. Please check the URL.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <p className="text-sm text-gray-400">
          Paste a link to your business video or ad, and our AI will analyze it for conversion optimization.
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="YouTube or Video URL..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500/50 transition-all"
          />
          <button
            onClick={handleAnalyze}
            disabled={isLoading}
            className="px-6 bg-green-500 text-black font-bold rounded-xl hover:bg-green-400 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Analyze
          </button>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 min-h-[300px]">
        {analysis ? (
          <div className="prose prose-invert max-w-none text-sm leading-relaxed">
            <ReactMarkdown>{analysis}</ReactMarkdown>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-gray-500 text-center py-12">
            <Video className="w-12 h-12 opacity-10 mb-4" />
            <p>Analysis report will appear here</p>
          </div>
        )}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-green-400 mb-4" />
            <p className="text-sm font-bold animate-pulse">Thinking deeply about your content...</p>
          </div>
        )}
      </div>
    </div>
  );
}

// --- Inquiry Form Component ---
function InquiryForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    message: ""
  });
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const services = [
    { id: 'logo', label: "LOGO SERVICE", icon: Sparkles },
    { id: 'banner', label: "BANNER SERVICE", icon: Layout },
    { id: 'poster', label: "POSTER SERVICE", icon: ImageIcon },
    { id: 'carousel', label: "CAROUSEL SERVICE", icon: Layers },
    { id: 'ai', label: "AI RECEPTIONIST SERVICE", icon: Zap }
  ];

  const toggleService = (service: string) => {
    setSelectedServices(prev => 
      prev.includes(service) 
        ? prev.filter(s => s !== service) 
        : [...prev, service]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      alert("Please select at least one service.");
      setStep(1);
      return;
    }
    setIsSubmitting(true);

    try {
      await addDoc(collection(db, 'inquiries'), {
        ...formData,
        services: selectedServices,
        createdAt: new Date().toISOString(),
        userId: auth.currentUser?.uid || null
      });
      setIsSuccess(true);
      setFormData({ name: "", email: "", whatsapp: "", message: "" });
      setSelectedServices([]);
      setStep(1);
    } catch (error) {
      console.error(error);
      alert("Error submitting inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h3 className="text-3xl font-bold mb-4">Inquiry Sent!</h3>
        <p className="text-gray-400 mb-10 text-lg">I'll review your selected services and get back to you within 24 hours.</p>
        <button 
          onClick={() => setIsSuccess(false)} 
          className="px-8 py-4 bg-green-500 text-black font-bold rounded-xl hover:bg-green-400 transition-all"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-4 mb-10">
        {[1, 2].map((s) => (
          <div key={s} className="flex items-center gap-3">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all border-2",
              step === s 
                ? "bg-green-500 border-green-500 text-black shadow-[0_0_20px_rgba(34,197,94,0.3)]" 
                : step > s 
                  ? "bg-green-500/20 border-green-500/50 text-green-500" 
                  : "bg-white/5 border-white/10 text-gray-500"
            )}>
              {s}
            </div>
            <div className={cn(
              "text-xs font-bold uppercase tracking-[0.2em]",
              step === s ? "text-white" : "text-gray-500"
            )}>
              {s === 1 ? "Select Services" : "Contact Details"}
            </div>
            {s === 1 && <div className="w-12 h-[1px] bg-white/10 mx-2" />}
          </div>
        ))}
      </div>

      {step === 1 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {services.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => toggleService(service.label)}
                className={cn(
                  "flex items-center gap-5 p-6 rounded-3xl border-2 transition-all text-left group relative overflow-hidden",
                  selectedServices.includes(service.label) 
                    ? "bg-green-500/10 border-green-500 text-green-400" 
                    : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20 hover:bg-white/[0.07]"
                )}
              >
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center transition-all",
                  selectedServices.includes(service.label) 
                    ? "bg-green-500 text-black shadow-lg shadow-green-500/20" 
                    : "bg-white/5 text-gray-500 group-hover:text-white"
                )}>
                  <service.icon className="w-7 h-7" />
                </div>
                <div>
                  <div className="font-bold text-lg tracking-tight mb-1">{service.label}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest font-medium">Professional Solution</div>
                </div>
                <div className="ml-auto">
                  <div className={cn(
                    "w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all",
                    selectedServices.includes(service.label) 
                      ? "bg-green-500 border-green-500" 
                      : "border-white/10"
                  )}>
                    {selectedServices.includes(service.label) && <CheckCircle2 className="w-5 h-5 text-black" />}
                  </div>
                </div>
              </button>
            ))}
          </div>
          
          <div className="pt-4">
            <button
              disabled={selectedServices.length === 0}
              onClick={() => setStep(2)}
              className="w-full py-5 bg-green-500 text-black font-bold rounded-2xl hover:bg-green-400 transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-xl shadow-green-500/20"
            >
              Continue to Your Details
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-center text-gray-500 text-xs mt-4 uppercase tracking-widest">
              Select at least one service to continue
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Full Name</label>
              <input
                required
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-green-500/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Email Address</label>
              <input
                required
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-green-500/50 transition-all"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">WhatsApp Number (Optional)</label>
            <input
              type="text"
              placeholder="+91 00000 00000"
              value={formData.whatsapp}
              onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-green-500/50 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Project Details</label>
            <textarea
              required
              placeholder="Tell me more about your project goals..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-green-500/50 transition-all h-32 resize-none"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex-1 py-5 bg-white/5 text-white font-bold rounded-2xl hover:bg-white/10 transition-all border border-white/10 flex items-center justify-center gap-2"
            >
              Back to Services
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-[2] py-5 bg-green-500 text-black font-bold rounded-2xl hover:bg-green-400 transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-xl shadow-green-500/20"
            >
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              Send My Inquiry
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
