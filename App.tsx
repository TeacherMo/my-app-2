import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  ShieldCheck, 
  ShieldAlert,
  Users, 
  BookOpen, 
  ArrowRight, 
  CheckCircle2, 
  LayoutDashboard, 
  ClipboardList, 
  CreditCard, 
  UserCheck,
  Menu,
  X,
  ChevronRight,
  ExternalLink,
  BarChart3,
  LogOut,
  Mail,
  Phone,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';

// --- Types ---
interface Application {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  church_name: string;
  payment_status: 'pending' | 'verified' | 'failed';
  verification_status: 'pending' | 'pastoral_confirmed' | 'admin_approved' | 'rejected';
  created_at: string;
}

interface Stats {
  totalApplications: number;
  approvalRate: number;
  pendingPayments: number;
  totalMessages: number;
  genderRatio: { male: number; female: number };
}

// --- Components ---

const Navbar = ({ 
  onViewChange, 
  currentView, 
  onAdminClick, 
  isAdmin, 
  isAuthenticated, 
  onLogout 
}: { 
  onViewChange: (view: 'home' | 'about' | 'contact') => void, 
  currentView: string,
  onAdminClick: () => void, 
  isAdmin: boolean, 
  isAuthenticated: boolean, 
  onLogout: () => void 
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (view: 'home' | 'about' | 'contact') => {
    onViewChange(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-cream/90 backdrop-blur-md border-b border-brand-gold/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity group"
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-brand-navy rounded-full flex items-center justify-center group-hover:bg-brand-emerald transition-colors">
            <Heart className="text-brand-gold-vibrant w-4 h-4 sm:w-6 sm:h-6" />
          </div>
          <span className="text-lg sm:text-2xl font-serif font-bold tracking-tight text-brand-navy">CovenantConnect</span>
        </button>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <button 
              key={link.id}
              onClick={() => handleNavClick(link.id as any)}
              className={`text-sm font-bold uppercase tracking-widest transition-all relative group ${currentView === link.id ? 'text-brand-emerald' : 'text-brand-navy/60 hover:text-brand-emerald'}`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-emerald transition-all group-hover:w-full ${currentView === link.id ? 'w-full' : ''}`} />
            </button>
          ))}
          {!isAuthenticated && (
            <button 
              onClick={onAdminClick}
              className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 text-brand-navy/60 hover:text-brand-emerald transition-colors"
            >
              <LayoutDashboard size={18} />
              Admin
            </button>
          )}
          <a 
            href="https://forms.gle/hdn4ii5gr6wiTEBj9" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-emerald text-brand-cream px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-emerald/90 transition-all shadow-lg shadow-brand-emerald/20 hover:scale-105"
          >
            Apply Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <a 
            href="https://forms.gle/hdn4ii5gr6wiTEBj9" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-emerald text-brand-cream px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-md shadow-brand-emerald/10"
          >
            Apply
          </a>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-navy p-2"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-cream border-b border-brand-gold/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map(link => (
                <button 
                  key={link.id}
                  onClick={() => handleNavClick(link.id as any)}
                  className={`text-lg font-serif text-left ${currentView === link.id ? 'text-brand-gold' : 'text-brand-navy'}`}
                >
                  {link.label}
                </button>
              ))}
              <hr className="border-brand-gold/10" />
              {!isAuthenticated && (
                <button 
                  onClick={() => { onAdminClick(); setIsMobileMenuOpen(false); }}
                  className="text-lg font-serif text-left text-brand-navy flex items-center gap-2"
                >
                  <LayoutDashboard size={20} />
                  Admin Portal
                </button>
              )}
              <a 
                href="https://forms.gle/hdn4ii5gr6wiTEBj9" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-navy text-brand-cream px-8 py-4 rounded-full text-center font-bold shadow-lg"
              >
                Apply Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ onViewChange }: { onViewChange: (view: 'home' | 'about' | 'contact') => void }) => (
  <footer className="py-20 px-6 border-t border-brand-gold/20 bg-brand-navy text-brand-cream relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-gold via-brand-emerald to-brand-burgundy" />
    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16 relative z-10">
      <div className="md:col-span-2">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 bg-brand-emerald rounded-full flex items-center justify-center shadow-lg shadow-brand-emerald/20">
            <Heart className="text-brand-gold-vibrant w-6 h-6" />
          </div>
          <span className="text-2xl font-serif font-bold text-brand-cream tracking-tight">CovenantConnect</span>
        </div>
        <p className="text-brand-cream/60 max-w-sm leading-relaxed text-lg">
          A spiritually grounded community for mature Christian singles ready for marriage the kingdom way.
        </p>
      </div>
      
      <div>
        <h4 className="font-bold text-brand-gold-vibrant mb-8 uppercase text-xs tracking-[0.2em]">Platform</h4>
        <ul className="space-y-4">
          <li><button onClick={() => onViewChange('home')} className="text-brand-cream/60 hover:text-brand-gold-vibrant transition-colors font-medium">Home</button></li>
          <li><button onClick={() => onViewChange('about')} className="text-brand-cream/60 hover:text-brand-gold-vibrant transition-colors font-medium">About Us</button></li>
          <li><button onClick={() => onViewChange('contact')} className="text-brand-cream/60 hover:text-brand-gold-vibrant transition-colors font-medium">Contact</button></li>
        </ul>
      </div>

      <div>
        <h4 className="font-bold text-brand-gold-vibrant mb-8 uppercase text-xs tracking-[0.2em]">Legal</h4>
        <ul className="space-y-4">
          <li><a href="#" className="text-brand-cream/60 hover:text-brand-gold-vibrant transition-colors font-medium">Privacy Policy</a></li>
          <li><a href="#" className="text-brand-cream/60 hover:text-brand-gold-vibrant transition-colors font-medium">Terms of Service</a></li>
          <li><a href="#" className="text-brand-cream/60 hover:text-brand-gold-vibrant transition-colors font-medium">Community Guidelines</a></li>
        </ul>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
      <p className="text-sm text-brand-cream/40 font-medium tracking-wide">© 2026 CovenantConnect for Mature Singles. All rights reserved.</p>
      <div className="flex gap-6">
        {[
          { name: 'Instagram', icon: <Instagram size={20} /> },
          { name: 'Facebook', icon: <Facebook size={20} /> },
          { name: 'Twitter', icon: <Twitter size={20} /> }
        ].map(social => (
          <a 
            key={social.name} 
            href="#" 
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-cream/40 hover:bg-brand-gold-vibrant hover:text-brand-navy transition-all hover:scale-110 shadow-lg"
          >
            <span className="sr-only">{social.name}</span>
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

const Hero = () => (
  <section className="relative pt-24 sm:pt-32 md:pt-40 pb-12 sm:pb-20 px-4 sm:px-6 overflow-hidden bg-brand-cream">
    {/* Decorative background elements */}
    <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-emerald/5 -skew-x-12 transform translate-x-1/4 z-0" />
    <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl z-0" />
    
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-12 items-center relative z-10">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-emerald/10 text-brand-emerald text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-4 sm:mb-6 border border-brand-emerald/20">
          <ShieldCheck size={14} />
          Safe, Prayerful & Intentional Space
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif text-brand-navy leading-[1.1] mb-4 sm:mb-6">
          CovenantConnect for <span className="italic text-brand-emerald">Mature Singles</span>
        </h1>
        <p className="text-lg sm:text-xl font-serif italic text-brand-burgundy mb-4">
          “He makes all things beautiful in His time.” – Ecclesiastes 3:11
        </p>
        <p className="text-base sm:text-lg text-brand-navy/70 max-w-lg mb-8 sm:mb-10 leading-relaxed">
          A community for Mature-Marriage Conscious Christian Singles Ready for Marriage the kingdom way rather than desperation or pressure.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a 
            href="https://forms.gle/hdn4ii5gr6wiTEBj9"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-emerald text-brand-cream px-8 py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-xl shadow-brand-emerald/20"
          >
            Register Now <ArrowRight size={20} />
          </a>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative mt-8 lg:mt-0"
      >
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-brand-cream/50">
          <img 
            src="https://res.cloudinary.com/dhjjgkugl/image/upload/v1773352194/ChatGPT_Image_Mar_12_2026_10_49_10_PM_sftmzk.png" 
            alt="Mature Christian Couple" 
            className="w-full h-auto block"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-brand-emerald text-brand-cream p-4 sm:p-6 rounded-2xl shadow-xl border border-brand-gold/20 max-w-[200px] sm:max-w-[240px]">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 rounded-full bg-brand-gold-vibrant animate-pulse" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-brand-cream/70">God's Perfect Timing</span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-brand-cream">"Meeting serious, godly singles in a safe environment."</p>
        </div>
      </motion.div>
    </div>
  </section>
);

const ProcessStep = ({ number, title, description }: { number: string, title: string, description: string }) => (
  <div className="relative p-8 rounded-3xl border border-brand-gold/10 hover:border-brand-gold/30 transition-colors group">
    <span className="text-5xl font-serif text-brand-gold/20 absolute top-4 right-8 group-hover:text-brand-gold/40 transition-colors">{number}</span>
    <h3 className="text-xl font-bold mb-4 text-brand-navy">{title}</h3>
    <p className="text-brand-navy/60 leading-relaxed">{description}</p>
  </div>
);

const LandingPage = ({ onViewChange }: { onViewChange: (view: 'home' | 'about' | 'contact') => void }) => (
  <div className="bg-brand-cream min-h-screen">
    <Hero />
    
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-gold via-brand-emerald to-brand-burgundy" />
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif mb-6 sm:mb-8 text-brand-navy">Are You a Mature Christian Single Who’s Ready for Marriage?</h2>
        <div className="space-y-4 sm:space-y-6 text-base sm:text-xl text-brand-navy/70 leading-relaxed">
          <p>You’ve prayed. You’ve waited. You’ve trusted God.</p>
          <p>But let’s be honest—meeting other serious, godly singles at this stage in life can feel almost impossible. Friends are busy with families, church connections feel limited, and online dating often feels shallow and disappointing.</p>
          <p>You’re not alone. Many Christian singles in their 30s, 40s, and beyond feel the same way.</p>
          <p className="font-bold text-brand-emerald text-lg sm:text-2xl">That’s why this program was created — to help you prepare, connect, and possibly meet your God-ordained life partner in a safe, prayerful, and intentional space.</p>
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-brand-cream relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl" />
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 sm:gap-16 relative z-10">
        <div>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-6 sm:mb-8 text-brand-navy border-b-2 border-brand-gold pb-4 tracking-tight">Who This Program is For</h3>
          <ul className="space-y-4 sm:space-y-6">
            {[
              "Christian men and women aged 35 and above who are serious about marriage.",
              "Singles who value godly relationships over casual flings.",
              "Believers who want to connect with like-minded people in a safe, faith-filled environment.",
              "Anyone who feels overlooked or discouraged but still trusts God’s perfect timing."
            ].map((text, i) => (
              <li key={i} className="flex gap-3 sm:gap-4 items-start group">
                <div className="w-8 h-8 rounded-full bg-brand-emerald/10 flex items-center justify-center shrink-0 mt-1 group-hover:bg-brand-emerald group-hover:text-brand-cream transition-all">
                  <CheckCircle2 size={18} className="text-brand-emerald group-hover:text-brand-cream" />
                </div>
                <p className="text-base sm:text-lg text-brand-navy/80 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-brand-navy p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] shadow-2xl border border-brand-gold/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full -mr-16 -mt-16 blur-2xl" />
          <h3 className="text-xl sm:text-2xl font-serif font-bold mb-6 sm:mb-8 text-brand-gold-vibrant italic">"You may be familiar with these..."</h3>
          <div className="space-y-4 sm:space-y-6 italic text-base sm:text-lg text-brand-cream/70">
            <p className="border-l-2 border-brand-gold pl-4">“It feels like all the good ones are taken.”</p>
            <p className="border-l-2 border-brand-gold pl-4">“I’m tired of waiting and I don’t want to compromise.”</p>
            <p className="border-l-2 border-brand-gold pl-4">“I wish there was a safe place to meet people who actually share my values.”</p>
          </div>
          <p className="mt-8 sm:mt-10 text-base sm:text-lg text-brand-cream font-medium leading-relaxed">
            The truth is — <span className="text-brand-gold-vibrant font-bold">God has not forgotten you.</span> Sometimes, all you need is the right environment where prayer meets preparation.
          </p>
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <h3 className="text-3xl sm:text-5xl font-serif text-center mb-12 sm:mb-20 text-brand-navy tracking-tight">What This Program Offers</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {[
            { icon: "💍", title: "Intentional Community", desc: "A community of like-minded Christian singles ready for marriage.", color: "bg-brand-emerald/5" },
            { icon: "💬", title: "Real Conversations", desc: "Real conversations on red flags, readiness, and building lasting marriages.", color: "bg-brand-burgundy/5" },
            { icon: "🎯", title: "Practical Activities", desc: "Practical activities that foster genuine connections without pressure.", color: "bg-brand-gold/5" },
            { icon: "🤝", title: "Safe Spaces", desc: "Safe, moderated spaces where you can interact with other serious Christian singles.", color: "bg-brand-navy/5" }
          ].map((item, i) => (
            <div key={i} className={`p-8 sm:p-10 rounded-[2rem] sm:rounded-[3rem] ${item.color} border border-brand-gold/10 text-center hover:scale-105 transition-all hover:shadow-xl group`}>
              <span className="text-4xl sm:text-6xl mb-6 sm:mb-8 block transform group-hover:scale-110 transition-transform">{item.icon}</span>
              <h4 className="text-lg sm:text-xl font-bold text-brand-navy mb-4">{item.title}</h4>
              <p className="text-sm sm:text-base text-brand-navy/70 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-brand-burgundy text-brand-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-brand-gold" />
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h3 className="text-2xl sm:text-4xl font-serif font-bold mb-10 sm:mb-16 text-brand-gold-vibrant uppercase tracking-widest">What This Program is Not</h3>
        <div className="grid gap-8 sm:gap-12">
          <div className="flex gap-4 sm:gap-8 items-start text-left bg-white/5 p-6 sm:p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all">
            <div className="w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center shrink-0">
              <ShieldAlert className="text-brand-gold-vibrant w-6 h-6" />
            </div>
            <p className="text-lg sm:text-xl text-brand-cream/90 leading-relaxed font-medium">This is <span className="text-brand-gold-vibrant font-bold">not a matchmaking service.</span> It’s a Spirit-led community designed to create opportunities for love to bloom God’s way.</p>
          </div>
          <div className="flex gap-4 sm:gap-8 items-start text-left bg-white/5 p-6 sm:p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all">
            <div className="w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center shrink-0">
              <Users className="text-brand-gold-vibrant w-6 h-6" />
            </div>
            <p className="text-lg sm:text-xl text-brand-cream/90 leading-relaxed font-medium">It's <span className="text-brand-gold-vibrant font-bold">not affiliated to a particular denomination</span>—it's a community for anyone who is a child of God, who believes in the Lordship of Jesus Christ.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-emerald/5 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 sm:gap-20 items-center relative z-10">
        <div className="order-2 md:order-1 relative">
          <div className="absolute -inset-4 bg-brand-emerald/10 rounded-[2.5rem] sm:rounded-[3.5rem] blur-xl" />
          <div className="aspect-square rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl relative border-4 border-brand-emerald/20">
            <img 
              src="https://res.cloudinary.com/dhjjgkugl/image/upload/v1773350978/ChatGPT_Image_Mar_12_2026_10_29_00_PM_ihc3s1.png" 
              alt="Coach and Preacher" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="order-1 md:order-2">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-emerald/10 text-brand-emerald text-sm font-bold uppercase tracking-widest mb-6">
            <Heart size={16} />
            The Vision
          </div>
          <h3 className="text-3xl sm:text-5xl font-serif mb-6 sm:mb-8 text-brand-navy leading-tight">Why I Started This Program</h3>
          <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-brand-navy/70 leading-relaxed">
            <p>As a Christian family life coach and preacher, I’ve seen too many mature singles feel stuck — waiting but not connecting, praying but not preparing.</p>
            <p>God laid this vision on my heart: to build a safe space where faith, preparation, and connection meet. A place where singles can grow, meet, and possibly find the partner they’ve been praying for.</p>
            <div className="pt-4">
              <p className="font-bold text-brand-navy">Taiye Emmanuel Abiodun</p>
              <p className="text-sm text-brand-gold font-medium">Coach, Preacher and Family Life Expert</p>
            </div>
          </div>
          <div className="mt-8 sm:mt-12 p-8 sm:p-10 bg-brand-emerald text-brand-cream rounded-[2rem] sm:rounded-[3rem] shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700" />
            <h4 className="text-xl sm:text-2xl font-serif font-bold mb-6 text-brand-gold-vibrant">Your Next Step</h4>
            <p className="text-base sm:text-lg text-brand-cream/90 mb-8 leading-relaxed">Marriage is one of the biggest destiny decisions you will ever make. Don’t leave it to chance. Don’t keep waiting in silence.</p>
            <ul className="space-y-4 mb-10">
              {[
                "Take intentional steps toward your future.",
                "Surround yourself with people who share your faith and values.",
                "Position yourself for the godly relationship you’ve been asking God for."
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3 text-base sm:text-lg text-brand-cream/90">
                  <CheckCircle2 size={20} className="text-brand-gold-vibrant shrink-0 mt-1" />
                  {text}
                </li>
              ))}
            </ul>
            <a 
              href="https://forms.gle/hdn4ii5gr6wiTEBj9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-brand-gold-vibrant text-brand-navy px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white transition-all shadow-lg hover:shadow-brand-gold/20 group/btn"
            >
              Join the program today <ArrowRight size={20} className="group-hover/btn:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-brand-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-emerald via-brand-gold to-brand-burgundy" />
      <div className="max-w-5xl mx-auto relative z-10">
        <h3 className="text-3xl sm:text-5xl font-serif text-center mb-12 sm:mb-20 text-brand-navy tracking-tight">Joining Process</h3>
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
          {[
            { num: "1", title: "Faith Commitment", desc: "Must be a practicing Christian (believes in Christ, actively engaged in church fellowship).", sub: "Willing to uphold Biblical principles of purity, integrity, and marriage.", color: "border-brand-emerald" },
            { num: "2", title: "Age & Maturity", desc: "Target: 35 years and above (to focus on mature singles who are serious about marriage).", sub: "Exceptions can be made for slightly younger participants if they demonstrate strong readiness.", color: "border-brand-gold" },
            { num: "3", title: "Marital Status", desc: "Must be single and legally divorced, or widowed.", sub: "No married-but-separated individuals (to avoid complications).", color: "border-brand-burgundy", subColor: "text-brand-burgundy" },
            { num: "4", title: "Readiness", desc: "Applicants should demonstrate a clear desire to pursue marriage, not just “explore options.”", color: "border-brand-emerald" },
            { num: "5", title: "Pastoral Reference", desc: "Each applicant provides a short recommendation from a pastor, mentor, or spiritual leader confirming their character.", color: "border-brand-gold" },
            { num: "6", title: "Commitment", desc: "Willingness to attend all sessions (online/offline) and participate in activities (mentorship, discussions, group prayer).", color: "border-brand-burgundy" }
          ].map((item, i) => (
            <div key={i} className={`bg-white p-8 sm:p-10 rounded-[2rem] sm:rounded-[3rem] shadow-sm border-l-8 ${item.color} hover:shadow-md transition-all group`}>
              <div className="flex items-center gap-4 mb-6">
                <span className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${item.color.replace('border-', 'bg-')}`}>
                  {item.num}
                </span>
                <h4 className="font-bold text-brand-navy text-lg sm:text-xl">{item.title}</h4>
              </div>
              <p className="text-brand-navy/70 text-base sm:text-lg mb-4 leading-relaxed">{item.desc}</p>
              {item.sub && (
                <p className={`text-sm sm:text-base italic ${item.subColor || 'text-brand-navy/50'}`}>{item.sub}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-brand-gold" />
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h3 className="text-3xl sm:text-5xl font-serif mb-12 sm:mb-16 text-brand-navy tracking-tight">Financial Commitment</h3>
        <div className="inline-block p-10 sm:p-16 bg-brand-emerald text-brand-cream rounded-[3rem] sm:rounded-[4rem] border-4 border-brand-gold/20 shadow-2xl relative group">
          <div className="absolute -top-6 -right-6 bg-brand-gold-vibrant text-brand-navy font-bold px-6 py-2 rounded-full shadow-lg transform rotate-12 group-hover:rotate-0 transition-transform">
            Limited Slots
          </div>
          <span className="text-5xl sm:text-7xl font-bold text-brand-gold-vibrant mb-6 block tracking-tighter">₦20,000</span>
          <p className="text-lg sm:text-xl text-brand-cream/80 max-w-md mx-auto leading-relaxed">To help us cover the administrative costs of running each cohort and ensure everyone is as committed as you are, we ask for a small program fee.</p>
        </div>
        
        <div className="mt-24 sm:mt-32">
          <h3 className="text-3xl sm:text-5xl font-serif mb-12 sm:mb-20 text-brand-navy tracking-tight">How does it work?</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 text-left">
            {[
              { title: "30-Day Community", desc: "It's going to be a 30 day online community of mature Christian singles.", icon: "📅", color: "bg-brand-emerald/5" },
              { title: "WhatsApp Group", desc: "You will be added in a WhatsApp group for interactions and engagement.", icon: "📱", color: "bg-brand-gold/5" },
              { title: "Weekly Zoom Calls", desc: "There will be a weekly Zoom call for our weekly teachings.", icon: "🎥", color: "bg-brand-burgundy/5" }
            ].map((item, i) => (
              <div key={i} className={`p-8 sm:p-10 ${item.color} rounded-[2rem] sm:rounded-[3rem] border border-brand-gold/10 hover:shadow-xl transition-all group`}>
                <span className="text-4xl mb-6 block group-hover:scale-110 transition-transform">{item.icon}</span>
                <h4 className="font-bold text-brand-navy mb-4 text-lg sm:text-xl">{item.title}</h4>
                <p className="text-base sm:text-lg text-brand-navy/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-brand-cream">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl sm:text-3xl font-serif text-center mb-10 sm:mb-16 text-brand-navy">❓ *Frequently Asked Questions*</h3>
        <div className="space-y-4 sm:space-y-6">
          <FAQItem 
            question="Is this a matchmaking service?" 
            answer="No. This is a guided community for faith-based connections, prayer, and preparation." 
          />
          <FAQItem 
            question="Do I need to be part of a specific denomination?" 
            answer="No. All mature Christian singles are welcome." 
          />
          <FAQItem 
            question="How do I meet a life partner?" 
            answer="Through intentional interactions, engagement and activities that will be taking place in the community, you can meet someone." 
          />
          <FAQItem 
            question="Can I reach out to someone I feel drawn to?" 
            answer="Yes, you can DM someone you feel connected to, however, you do it it with all sense of responsibility and curtesy." 
          />
          <FAQItem 
            question="Can I meet physically with the person I feel attracted to?" 
            answer="Yes, but that would have been after you both have agreed to meet each other and duly informed the admin." 
          />
          <FAQItem 
            question="What if I’m not sure I’m ready?" 
            answer="This program will help you gain clarity, confidence, and godly guidance on your readiness for marriage." 
          />
        </div>
      </div>
    </section>

    <section className="py-24 px-6 bg-brand-emerald text-brand-cream text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-emerald via-brand-emerald to-brand-navy opacity-90" />
      <div className="absolute top-0 left-0 w-full h-1 bg-brand-gold" />
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif mb-10 sm:mb-12 leading-tight">Don’t miss this chance to position yourself for the marriage you’ve prayed for.</h2>
        <a 
          href="https://forms.gle/hdn4ii5gr6wiTEBj9"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-brand-gold-vibrant text-brand-navy px-12 py-6 rounded-full text-xl sm:text-2xl font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-2xl shadow-brand-gold/40 hover:bg-white"
        >
          Register Now — Your Love Story Can Begin Here
        </a>
      </div>
    </section>

    <Footer onViewChange={onViewChange} />
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-brand-gold/20 overflow-hidden shadow-sm hover:shadow-md transition-all group">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 sm:px-10 py-5 sm:py-8 text-left flex items-center justify-between hover:bg-brand-emerald/5 transition-colors"
      >
        <span className="font-bold text-brand-navy text-base sm:text-lg group-hover:text-brand-emerald transition-colors">{question}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-brand-emerald text-brand-cream rotate-90' : 'bg-brand-gold/20 text-brand-gold'}`}>
          <ChevronRight size={20} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-6 sm:px-10 pb-6 sm:pb-10 text-brand-navy/70 text-base sm:text-lg leading-relaxed border-t border-brand-gold/10 pt-4"
          >
            {answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AboutPage = ({ onViewChange }: { onViewChange: (view: 'home' | 'about' | 'contact') => void }) => (
  <div className="bg-brand-cream min-h-screen pt-24 sm:pt-32 pb-0 px-4 sm:px-6">
    <div className="max-w-5xl mx-auto mb-12 sm:mb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10 sm:mb-16"
      >
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-brand-navy mb-4 sm:mb-6">Our Story & Vision</h1>
        <p className="text-lg sm:text-xl text-brand-navy/60 italic font-serif">“He makes all things beautiful in His time.” – Ecclesiastes 3:11</p>
      </motion.div>

      <div className="space-y-16 sm:space-y-24">
        {/* Vision & Mission Section */}
        <section className="bg-brand-emerald text-brand-cream p-10 sm:p-16 md:p-20 rounded-[3rem] sm:rounded-[4rem] relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-brand-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-brand-burgundy/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          <div className="grid md:grid-cols-2 gap-12 sm:gap-16 relative z-10">
            <div className="space-y-6">
              <div className="w-16 h-1 bg-brand-gold-vibrant" />
              <h2 className="text-3xl sm:text-5xl font-serif text-brand-gold-vibrant mb-6">Our Vision</h2>
              <p className="text-brand-cream/90 text-lg sm:text-xl leading-relaxed font-medium">
                To build a spiritually grounded gateway for Christian singles 30+ who are genuinely born again, active in their local church, and ready for the sacred commitment of marriage.
              </p>
            </div>
            <div className="space-y-6">
              <div className="w-16 h-1 bg-brand-gold-vibrant" />
              <h2 className="text-3xl sm:text-5xl font-serif text-brand-gold-vibrant mb-6">Our Mission</h2>
              <p className="text-brand-cream/90 text-lg sm:text-xl leading-relaxed font-medium">
                To help you prepare, connect, and possibly meet your God-ordained life partner in a safe, prayerful, and intentional space where spiritual accountability is the foundation.
              </p>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl border-4 sm:border-8 border-white mb-6 sm:mb-8">
                <img 
                  src="https://res.cloudinary.com/dhjjgkugl/image/upload/v1773333272/taiye_q8r33r.jpg" 
                  alt="Taiye Emmanuel Abiodun" 
                  className="w-full aspect-[4/5] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="bg-white p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] shadow-sm border border-brand-gold/10">
                <h3 className="text-lg sm:text-xl font-serif text-brand-navy mb-4">Connect with the Founder</h3>
                <div className="space-y-4 text-brand-navy/70 text-sm sm:text-base">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand-cream flex items-center justify-center text-brand-gold shrink-0">
                      <Mail size={16} />
                    </div>
                    <a href="mailto:taiyeemmanuelabiodun@gmail.com" className="hover:text-brand-gold transition-colors truncate">taiyeemmanuelabiodun@gmail.com</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand-cream flex items-center justify-center text-brand-gold shrink-0">
                      <Phone size={16} />
                    </div>
                    <a href="tel:08132967068" className="hover:text-brand-gold transition-colors">08132967068</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8 lg:space-y-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-serif text-brand-navy mb-6">Meet the Founder</h2>
              <div className="space-y-6 text-brand-navy/80 leading-relaxed text-base sm:text-lg">
                <p className="font-medium text-brand-navy">
                  Taiye Emmanuel Abiodun is a Family Life Practitioner who helps youth, particularly mature singles, transcend from just desiring to take decisive and intentional effort towards achieving a purposeful, productive and peaceful relationship that leads to blissful marriage.
                </p>
                <p>
                  He works with married couples, especially young married couples, to craft practical systems that make for a blissful marriage and home.
                </p>
                <p>
                  He holds a family life coaching certification called <span className="text-brand-gold font-bold">Family System Engineering Certification</span> from Family System Engineering and Family Life Development Center, Lagos.
                </p>
                <p>
                  He is the Team Lead at <span className="font-bold">Rebuilders Network International (RNI)</span>, an interdenominational faith-based family life organisation, saddled with the responsibility of rebuilding ancient ruins (faulty family and relationship systems) via the message of love, liberation, consolation and scripturally balanced teaching on sex and relationship.
                </p>
                <p>
                  He is based in Uyo, Akwa Ibom, married to his wife Racheal and blessed with two girls, Zoe and Agape.
                </p>
              </div>
            </div>

            <div className="bg-brand-cream/50 p-6 sm:p-10 rounded-[1.5rem] sm:rounded-[2.5rem] border border-brand-gold/10">
              <h3 className="text-xl sm:text-2xl font-serif text-brand-navy mb-6 sm:mb-8 flex items-center gap-3">
                <BookOpen className="text-brand-gold" />
                Published Works
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                {[
                  { title: "The Diary of an Intentional Lover", desc: "A guide to purposeful affection.", image: "https://res.cloudinary.com/dhjjgkugl/image/upload/v1773333559/taye_10_tcqalm.jpg" },
                  { title: "Your Life Partner, Your Choice", desc: "Understanding God's idea on finding your life partner.", image: "https://res.cloudinary.com/dhjjgkugl/image/upload/v1773333495/taye_2024_sjqenb.jpg" },
                  { title: "Chronicles of a Newly Wed Virgins", desc: "A perspective on readiness and timing.", image: "https://res.cloudinary.com/dhjjgkugl/image/upload/v1773333473/12345678910taye_chrjsz.jpg" },
                  { title: "Chronicles of Newly Wed Virgins", desc: "Co-authored with his wife, Racheal.", image: "https://res.cloudinary.com/dhjjgkugl/image/upload/v1773333454/book_1234_agrrjl.jpg", highlight: true },
                  { title: "Don't Marry a Good Person", desc: "A practical guide on how to marry right." }
                ].map((book, idx) => (
                  <div key={idx} className={`p-4 sm:p-6 rounded-2xl bg-white shadow-sm border flex gap-4 items-start ${book.highlight ? 'border-brand-gold' : 'border-brand-gold/5'}`}>
                    {book.image && (
                      <div className="w-16 h-24 sm:w-20 sm:h-28 shrink-0 rounded-lg overflow-hidden shadow-md border border-brand-gold/10">
                        <img 
                          src={book.image} 
                          alt={book.title} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                    <div className="flex-1">
                      <h4 className="font-bold text-brand-navy mb-2 leading-snug text-sm sm:text-base">{book.title}</h4>
                      <p className="text-xs sm:text-sm text-brand-navy/60 italic">{book.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* A Kingdom Approach */}
        <section className="text-center max-w-3xl mx-auto pt-10">
          <h2 className="text-3xl font-serif text-brand-navy mb-6">A Kingdom Approach</h2>
          <p className="text-brand-navy/70 leading-relaxed mb-8 text-lg">
            We believe that marriage is a covenant, not just a contract. Our approach combines spiritual mentorship with practical interaction, ensuring that every connection is built on a solid foundation of faith and shared values.
          </p>
          <div className="flex justify-center gap-4">
            <div className="w-12 h-1 bg-brand-gold/30 rounded-full" />
            <div className="w-12 h-1 bg-brand-gold rounded-full" />
            <div className="w-12 h-1 bg-brand-gold/30 rounded-full" />
          </div>
        </section>
      </div>
    </div>
    <Footer onViewChange={onViewChange} />
  </div>
);

const ContactPage = ({ onViewChange }: { onViewChange: (view: 'home' | 'about' | 'contact') => void }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) setSubmitted(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-brand-cream min-h-screen pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto mb-12 sm:mb-20">
        <div className="text-center mb-10 sm:mb-16">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-brand-navy mb-4 sm:mb-6">Get in Touch</h1>
          <p className="text-base sm:text-xl text-brand-navy/60 max-w-2xl mx-auto">
            We are here to support you on your journey. Whether you have questions about the program or just need a word of encouragement, reach out to us.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 sm:p-10 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-sm border border-brand-gold/10"
          >
            {submitted ? (
              <div className="text-center py-8 sm:py-12">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl sm:text-2xl font-serif text-brand-navy mb-4">Message Sent!</h3>
                <p className="text-sm sm:text-base text-brand-navy/60">Thank you for reaching out. A member of our team will get back to you shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-6 sm:mt-8 text-brand-gold font-bold hover:underline text-sm sm:text-base"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-brand-navy/40 mb-1 sm:mb-2">Full Name</label>
                    <input name="name" type="text" className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-gold outline-none text-sm sm:text-base" placeholder="John Doe" required />
                  </div>
                  <div>
                    <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-brand-navy/40 mb-1 sm:mb-2">Email Address</label>
                    <input name="email" type="email" className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-gold outline-none text-sm sm:text-base" placeholder="john@example.com" required />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-brand-navy/40 mb-1 sm:mb-2">Subject</label>
                  <input name="subject" type="text" className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-gold outline-none text-sm sm:text-base" placeholder="How can we help?" required />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-brand-navy/40 mb-1 sm:mb-2">Message</label>
                  <textarea name="message" rows={5} className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-gold outline-none resize-none text-sm sm:text-base" placeholder="Write your message here..." required></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-brand-navy text-brand-cream py-3.5 sm:py-4 rounded-xl font-bold hover:bg-brand-navy/90 transition-all shadow-lg shadow-brand-navy/20 disabled:opacity-50 text-sm sm:text-base"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6 sm:space-y-8"
          >
            <div className="bg-brand-navy text-brand-cream p-8 sm:p-10 rounded-[1.5rem] sm:rounded-[2.5rem]">
              <h3 className="text-xl sm:text-2xl font-serif mb-6 text-brand-gold">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-brand-gold/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="text-brand-gold w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-brand-gold/60 mb-1">Email Us</p>
                    <p className="text-base sm:text-lg break-all">taiyeemmanuelabiodun@gmail.com</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-brand-gold/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="text-brand-gold w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-brand-gold/60 mb-1">Call Us</p>
                    <p className="text-base sm:text-lg">08132967068</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 sm:p-10 border border-brand-gold/20 rounded-[1.5rem] sm:rounded-[2.5rem] bg-white/50 backdrop-blur-sm">
              <h3 className="text-lg sm:text-xl font-serif mb-4 text-brand-navy">Follow Our Journey</h3>
              <p className="text-sm sm:text-base text-brand-navy/60 mb-6">Stay connected for daily inspirations, marriage tips, and community updates.</p>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {['Instagram', 'Facebook', 'Twitter'].map((social) => (
                  <button key={social} className="px-4 py-2 rounded-full border border-brand-navy/10 text-xs sm:text-sm font-medium hover:bg-brand-navy hover:text-brand-cream transition-all">
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="mt-12 sm:mt-32">
        <Footer onViewChange={onViewChange} />
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const [apps, setApps] = useState<Application[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [activeTab, setActiveTab] = useState<'applications' | 'messages' | 'settings'>('applications');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appsRes, statsRes, messagesRes] = await Promise.all([
          fetch('/api/applications'),
          fetch('/api/stats'),
          fetch('/api/contacts')
        ]);
        const appsData = await appsRes.json();
        const statsData = await statsRes.json();
        const messagesData = await messagesRes.json();
        setApps(appsData);
        setStats(statsData);
        setMessages(messagesData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSync = async () => {
    await fetch('/api/applications/sync', { method: 'POST' });
    const res = await fetch('/api/applications');
    setApps(await res.json());
  };

  const updateStatus = async (id: number, field: string, value: string) => {
    await fetch(`/api/applications/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [field]: value })
    });
    setApps(apps.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  if (loading) return <div className="p-20 text-center">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-slate-50 pt-24 px-6 pb-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6 sm:mb-10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-brand-navy mb-2">Admin Portal</h1>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              <button 
                onClick={() => setActiveTab('applications')}
                className={`text-[10px] sm:text-sm font-bold uppercase tracking-widest pb-1 border-b-2 transition-all whitespace-nowrap ${activeTab === 'applications' ? 'border-brand-gold text-brand-navy' : 'border-transparent text-brand-navy/40'}`}
              >
                Applications
              </button>
              <button 
                onClick={() => setActiveTab('messages')}
                className={`text-[10px] sm:text-sm font-bold uppercase tracking-widest pb-1 border-b-2 transition-all whitespace-nowrap ${activeTab === 'messages' ? 'border-brand-gold text-brand-navy' : 'border-transparent text-brand-navy/40'}`}
              >
                Messages
              </button>
              <button 
                onClick={() => setActiveTab('settings')}
                className={`text-[10px] sm:text-sm font-bold uppercase tracking-widest pb-1 border-b-2 transition-all whitespace-nowrap ${activeTab === 'settings' ? 'border-brand-gold text-brand-navy' : 'border-transparent text-brand-navy/40'}`}
              >
                Settings
              </button>
            </div>
          </div>
          {activeTab === 'applications' && (
            <button 
              onClick={handleSync}
              className="bg-brand-navy text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg flex items-center gap-2 hover:bg-brand-navy/90 transition-all text-xs sm:text-sm"
            >
              <ClipboardList size={16} className="hidden sm:block" /> Sync
            </button>
          )}
        </div>

        {activeTab === 'applications' ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 mb-10">
              <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-2 sm:gap-3 text-slate-500 mb-2 sm:mb-4">
                  <Users size={16} />
                  <span className="text-[10px] sm:text-sm font-bold uppercase tracking-wider">Total Apps</span>
                </div>
                <div className="text-xl sm:text-3xl font-bold text-brand-navy">{stats?.totalApplications}</div>
              </div>
              <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-2 sm:gap-3 text-slate-500 mb-2 sm:mb-4">
                  <CheckCircle2 size={16} />
                  <span className="text-[10px] sm:text-sm font-bold uppercase tracking-wider">Approval</span>
                </div>
                <div className="text-xl sm:text-3xl font-bold text-brand-navy">{stats?.approvalRate.toFixed(1)}%</div>
              </div>
              <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-2 sm:gap-3 text-slate-500 mb-2 sm:mb-4">
                  <CreditCard size={16} />
                  <span className="text-[10px] sm:text-sm font-bold uppercase tracking-wider">Pending</span>
                </div>
                <div className="text-xl sm:text-3xl font-bold text-brand-navy">{stats?.pendingPayments}</div>
              </div>
              <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-2 sm:gap-3 text-slate-500 mb-2 sm:mb-4">
                  <BookOpen size={16} />
                  <span className="text-[10px] sm:text-sm font-bold uppercase tracking-wider">Messages</span>
                </div>
                <div className="text-xl sm:text-3xl font-bold text-brand-navy">{stats?.totalMessages}</div>
              </div>
              <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200 col-span-2 md:col-span-1">
                <div className="flex items-center gap-2 sm:gap-3 text-slate-500 mb-2 sm:mb-4">
                  <BarChart3 size={16} />
                  <span className="text-[10px] sm:text-sm font-bold uppercase tracking-wider">Ratio</span>
                </div>
                <div className="text-xl sm:text-3xl font-bold text-brand-navy">{stats?.genderRatio.male}/{stats?.genderRatio.female}</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="font-bold text-brand-navy">Recent Applications</h2>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold">All</span>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold">Approved</span>
                  <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-[10px] font-bold">Pending</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                      <th className="px-6 py-4">Applicant</th>
                      <th className="px-6 py-4">Church Info</th>
                      <th className="px-6 py-4">Payment</th>
                      <th className="px-6 py-4">Verification</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {apps.map(app => (
                      <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-bold text-brand-navy">{app.full_name}</div>
                          <div className="text-xs text-slate-500">{app.email}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-slate-700">{app.church_name}</div>
                          <div className="text-xs text-slate-400">Pastoral Check Pending</div>
                        </td>
                        <td className="px-6 py-4">
                          <select 
                            value={app.payment_status}
                            onChange={(e) => updateStatus(app.id, 'payment_status', e.target.value)}
                            className={`text-xs font-bold px-3 py-1 rounded-full border-none focus:ring-2 focus:ring-brand-gold ${
                              app.payment_status === 'verified' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            <option value="pending">Pending</option>
                            <option value="verified">Verified</option>
                            <option value="failed">Failed</option>
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <select 
                            value={app.verification_status}
                            onChange={(e) => updateStatus(app.id, 'verification_status', e.target.value)}
                            className={`text-xs font-bold px-3 py-1 rounded-full border-none focus:ring-2 focus:ring-brand-gold ${
                              app.verification_status === 'admin_approved' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            <option value="pending">Pending</option>
                            <option value="pastoral_confirmed">Pastoral Confirmed</option>
                            <option value="admin_approved">Admin Approved</option>
                            <option value="rejected">Rejected</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-brand-navy hover:text-brand-gold transition-colors">
                            <ChevronRight size={20} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : activeTab === 'messages' ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h2 className="font-bold text-brand-navy">Contact Messages</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                    <th className="px-6 py-4">Sender</th>
                    <th className="px-6 py-4">Subject</th>
                    <th className="px-6 py-4">Message</th>
                    <th className="px-6 py-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {messages.map(msg => (
                    <tr key={msg.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-brand-navy">{msg.name}</div>
                        <div className="text-xs text-slate-500">{msg.email}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-700 font-medium">{msg.subject}</td>
                      <td className="px-6 py-4 text-sm text-slate-600 max-w-md truncate">{msg.message}</td>
                      <td className="px-6 py-4 text-xs text-slate-400">
                        {new Date(msg.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                  {messages.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-slate-400 italic">No messages yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="max-w-md bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-brand-navy mb-6">Security Settings</h2>
            <form onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const oldPassword = formData.get('oldPassword');
              const newPassword = formData.get('newPassword');
              const confirmPassword = formData.get('confirmPassword');

              if (newPassword !== confirmPassword) {
                alert("New passwords do not match");
                return;
              }

              const res = await fetch('/api/admin/password', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: 'admin', oldPassword, newPassword })
              });
              const data = await res.json();
              if (data.success) {
                alert("Password updated successfully");
                e.currentTarget.reset();
              } else {
                alert(data.message);
              }
            }} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-brand-navy/40 mb-2">Current Password</label>
                <input name="oldPassword" type="password" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-gold outline-none" required />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-brand-navy/40 mb-2">New Password</label>
                <input name="newPassword" type="password" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-gold outline-none" required />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-brand-navy/40 mb-2">Confirm New Password</label>
                <input name="confirmPassword" type="password" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-gold outline-none" required />
              </div>
              <button type="submit" className="w-full bg-brand-navy text-white py-3 rounded-xl font-bold hover:bg-brand-navy/90 transition-all">
                Update Password
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

const LoginForm = ({ onLogin }: { onLogin: (token: string) => void }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        onLogin(data.token);
      } else {
        setError(data.message || 'Invalid credentials');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-cream px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-brand-gold/10"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="text-brand-gold w-8 h-8" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-brand-navy">Admin Access</h2>
          <p className="text-brand-navy/50 text-sm">Please enter your credentials to continue.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-brand-navy/40 mb-2">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-brand-gold/20 focus:ring-2 focus:ring-brand-gold outline-none transition-all"
              placeholder="admin"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-brand-navy/40 mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-brand-gold/20 focus:ring-2 focus:ring-brand-gold outline-none transition-all"
              placeholder="••••••••"
              required
            />
          </div>
          {error && <p className="text-red-500 text-xs font-medium">{error}</p>}
          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-brand-navy text-brand-cream py-4 rounded-xl font-bold hover:bg-brand-navy/90 transition-all shadow-lg shadow-brand-navy/20 disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Sign In'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('admin_token'));
  const [currentView, setCurrentView] = useState<'home' | 'about' | 'contact'>('home');

  const handleLogin = (token: string) => {
    localStorage.setItem('admin_token', token);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setIsAuthenticated(false);
    setIsAdmin(false);
  };

  const handleViewChange = (view: 'home' | 'about' | 'contact') => {
    setCurrentView(view);
    setIsAdmin(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="font-sans selection:bg-brand-gold/30">
      {/* Background soft gradients for a relaxing feel */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none text-brand-navy">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-gold/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-navy/5 rounded-full blur-[120px]" />
      </div>

      <Navbar 
        onViewChange={handleViewChange}
        currentView={currentView}
        onAdminClick={() => setIsAdmin(true)} 
        isAdmin={isAdmin} 
        isAuthenticated={isAuthenticated}
        onLogout={handleLogout}
      />
      <AnimatePresence mode="wait">
        {isAdmin ? (
          isAuthenticated ? (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <AdminDashboard />
            </motion.div>
          ) : (
            <motion.div
              key="login"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoginForm onLogin={handleLogin} />
            </motion.div>
          )
        ) : (
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            {currentView === 'home' && <LandingPage onViewChange={handleViewChange} />}
            {currentView === 'about' && <AboutPage onViewChange={handleViewChange} />}
            {currentView === 'contact' && <ContactPage onViewChange={handleViewChange} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
