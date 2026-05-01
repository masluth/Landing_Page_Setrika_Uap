import React, { useState, useRef, useEffect } from 'react';
import { 
  motion, 
  AnimatePresence, 
  useMotionValue, 
  useSpring, 
  useTransform,
  Variants
} from 'motion/react';
import { 
  Wind, 
  Zap, 
  Timer, 
  ShieldCheck, 
  Wallet, 
  Sparkles, 
  Cloud, 
  CheckCircle2, 
  Truck, 
  Clock, 
  Store, 
  BadgeCheck, 
  Package, 
  ChevronDown, 
  MessageCircle, 
  Globe, 
  Share2, 
  Mail,
  Check
} from 'lucide-react';

// --- Types ---
interface AnimatedLogoProps {
  icon: React.ElementType;
  size?: number;
  featured?: boolean;
  className?: string;
  delay?: number;
}

// --- Animation Components ---

/**
 * AnimatedLogo: A high-performance, interactive icon wrapper.
 * Implements: Floating idle, magnetic hover, 3D tilt, light sweep, entrance stagger, and click pulse.
 */
const AnimatedLogo: React.FC<AnimatedLogoProps> = ({ 
  icon: Icon, 
  size = 24, 
  featured = false,
  className = "",
  delay = 0 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Magnetic and 3D Tilt Values
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Magnetic movement
    const moveX = (e.clientX - centerX) / 4;
    const moveY = (e.clientY - centerY) / 4;
    x.set(moveX);
    y.set(moveY);

    // 3D Tilt
    const tiltX = (e.clientY - centerY) / 5;
    const tiltY = (centerX - e.clientX) / 5;
    rotateX.set(tiltX);
    rotateY.set(tiltY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ 
        delay: delay * 0.05, 
        duration: 0.5, 
        ease: "easeOut" 
      }}
      style={{ 
        x: springX, 
        y: springY, 
        rotateX: springRotateX, 
        rotateY: springRotateY,
        perspective: 1000 
      }}
      className={`relative inline-flex items-center justify-center cursor-pointer group ${className}`}
    >
      {/* Premium Glow Aura (Featured only) */}
      {featured && (
        <motion.div 
          className="absolute inset-0 rounded-2xl bg-[#a855f7]/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      )}

      {/* Main Icon Container */}
      <motion.div
        className={`
          flex items-center justify-center p-3 rounded-2xl transition-all duration-500
          ${featured ? 'bg-gradient-to-br from-[#6366f1] to-[#a855f7] text-white shadow-[0_0_20px_rgba(139,92,246,0.2)] border border-white/20' : 'bg-white/[0.05] border border-white/[0.08] text-[#60a5fa]'}
          group-hover:shadow-[0_20px_50px_rgba(139,92,246,0.3)]
        `}
        animate={{ y: [-1, 1, -1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon size={size} strokeWidth={2.5} />
        
        {/* Animated Light Sweep / Shine Effect */}
        <motion.div 
          className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none"
        >
          <motion.div 
            className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-30deg]"
            initial={{ left: "-100%" }}
            whileHover={{ left: "200%" }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

/**
 * ScrollReveal: A wrapper component that applies scroll triggered entrance/exit animations.
 */
const ScrollReveal: React.FC<{ children: React.ReactNode, delay?: number, direction?: 'up' | 'down' | 'left' | 'right' }> = ({ children, delay = 0, direction = 'up' }) => {
  const variants = {
    hidden: { 
      opacity: 0, 
      y: direction === 'up' ? 30 : direction === 'down' ? -30 : 0,
      x: direction === 'left' ? 30 : direction === 'right' ? -30 : 0,
      filter: 'blur(8px)',
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      x: 0, 
      filter: 'blur(0px)',
      scale: 1,
      transition: {
        duration: 0.8,
        delay: delay,
        ease: [0.21, 0.47, 0.32, 0.98]
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      exit="hidden"
      viewport={{ once: false, amount: 0.1 }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
};

// --- Sections ---

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-[#60a5fa]/30">
      <div className="mesh-bg" />
      
      {/* Header */}
      <header className={`
        fixed top-0 w-full z-50 transition-all duration-500
        ${isScrolled ? 'glass-header py-3 shadow-2xl' : 'bg-transparent py-5'}
      `}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            className="flex items-center gap-3 cursor-pointer"
            whileHover={{ scale: 1.02 }}
          >
            <AnimatedLogo icon={Wind} featured size={28} className="!-m-1" />
            <span className="text-xl font-bold tracking-tighter premium-gradient-text">
              Setrika Express
            </span>
          </motion.div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            {['Home', 'Services', 'Pricing', 'FAQ'].map((item) => (
              <motion.a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                whileHover={{ y: -2, color: '#fff' }}
                className="transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </nav>

          {/* UBAH: "Start Project" → "Pesan Sekarang", diarahkan ke section #pricing */}
          <motion.a
            href="#pricing"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-slate-900 px-6 py-2.5 rounded-xl text-sm font-bold shadow-xl shadow-white/10"
          >
            Pesan Sekarang
          </motion.a>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative pt-48 pb-20 px-6 min-h-[90vh] flex flex-col items-center">
          <div className="text-center max-w-4xl mx-auto">
            <ScrollReveal delay={0.2}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 text-[#60a5fa] rounded-full text-xs font-semibold mb-8 border border-blue-500/20 shadow-inner uppercase tracking-wider">
                <Zap size={14} className="fill-[#60a5fa]" />
                Layanan Express 24 Jam
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.3}>
              <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-[1.1] tracking-tighter">
                Wear fresh{" "} <span className="premium-gradient-text whitespace-nowrap"> feel confident</span>
              </h1>
            </ScrollReveal>
            
            <ScrollReveal delay={0.4}>
              <p className="text-xl text-white/50 mb-12 max-w-2xl mx-auto leading-relaxed">
                Relax. We steam, press, and perfect every piece for you.
              </p>
            </ScrollReveal>

            <div className="flex flex-col sm:flex-row gap-5 justify-center mb-24">
  <ScrollReveal delay={0.5} direction="right">
    <motion.button
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={() =>
        window.open(
          "https://wa.me/6281285183134?text=Halo%20saya%20ingin%20menggunakan%20jasa%20Setrika%20Express",
          "_blank"
        )
      }
      className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-white/10 w-full sm:w-auto"
    >
      Pesan Sekarang
    </motion.button>
  </ScrollReveal>

  <ScrollReveal delay={0.6} direction="left">
    <motion.button
      whileHover={{ scale: 1.05, y: -5, backgroundColor: 'rgba(255,255,255,0.05)' }}
      whileTap={{ scale: 0.95 }}
      onClick={() => {
        document.getElementById("pricing")?.scrollIntoView({
          behavior: "smooth",
        });
      }}
      className="bg-white/5 border border-white/10 text-white px-10 py-5 rounded-2xl font-bold text-lg w-full sm:w-auto"
    >
      Lihat Harga
    </motion.button>
  </ScrollReveal>
</div>
          {/* UBAH: 3 card hero — teks diganti nyambung dengan laundry */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
            {[
              { icon: Timer, label: "EXPRESS", desc: "Selesai dalam 24 Jam" },
              { icon: ShieldCheck, label: "TERPERCAYA", desc: "Hasil Rapi & Higienis", featured: true },
              { icon: Wallet, label: "TERJANGKAU", desc: "Mulai Rp 5.000/kg" }
            ].map((item, i) => (
              <ScrollReveal key={i} delay={0.7 + (i * 0.1)}>
                <div className={`glass-card p-8 rounded-[32px] flex flex-col items-center gap-4 text-center h-full ${item.featured ? 'border-[#a855f7]/40 shadow-[#a855f7]/10' : ''}`}>
                  <AnimatedLogo icon={item.icon} featured={item.featured} delay={i} className="mb-2" />
                  <div>
                    <h3 className={`font-bold uppercase tracking-widest text-xs ${item.featured ? 'text-white' : 'text-white/40'}`}>{item.label}</h3>
                    <p className="text-sm text-white/60 mt-1">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section id="services" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <ScrollReveal>
                <h2 className="text-5xl font-bold mb-4 tracking-tighter">Kualitas Tanpa Kompromi</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="text-white/40 text-lg">Keunggulan layanan premium yang dirancang untuk kepuasan Anda.</p>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Sparkles, title: "Setrika Higienis", text: "Uap panas tinggi membunuh kuman pada serat kain terdalam." },
                { icon: Cloud, title: "Anti Bau Apek", text: "Parfum essence premium yang tahan lama dan menyegarkan." },
                { icon: CheckCircle2, title: "Rapi Sempurna", text: "Teknologi digital steam memastikan serat kain halus maksimal." },
                { icon: Truck, title: "Antar Jemput Gratis", text: "Kurir jemput & antar sesuai jadwal fleksibel Anda." },
                { icon: Clock, title: "Kilat 24 Jam", text: "Proses cepat tanpa mengurangi ketelitian hasil akhir." },
                { icon: Store, title: "Harga UMKM", text: "Kualitas bintang 5 dengan harga yang sangat terjangkau." }
              ].map((val, i) => (
                <ScrollReveal key={i} delay={(i % 3) * 0.1}>
                  <div className="glass-card p-10 rounded-[40px] group transition-all duration-500 overflow-hidden h-full h-full">
                    <AnimatedLogo icon={val.icon} size={32} className="mb-8" delay={i} />
                    <h3 className="text-xl font-bold mb-4 group-hover:text-[#60a5fa] transition-colors">{val.title}</h3>
                    <p className="text-white/50 leading-relaxed">{val.text}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <ScrollReveal>
                <h2 className="text-5xl font-bold mb-4 tracking-tighter">Harga Paling Terjangkau</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="text-white/40 text-lg">Kualitas premium dengan harga yang sangat ramah di kantong.</p>
              </ScrollReveal>
            </div>

            <div className="max-w-2xl mx-auto">
              <ScrollReveal delay={0.2} direction="up">
                <div className="glass-card p-12 md:p-16 rounded-[48px] flex flex-col items-center text-center border-[#a855f7]/40 ring-1 ring-[#a855f7]/20 shadow-2xl shadow-[#a855f7]/10 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#a855f7]/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-150" />
                  
                  <ScrollReveal delay={0.3}>
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#a855f7]/10 text-[#c084fc] rounded-full text-xs font-bold mb-8 border border-[#a855f7]/20 uppercase tracking-widest">
                      Best Value Guarantee
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.4}>
                    <h3 className="text-3xl font-bold mb-6 text-white">Layanan Cuci & Setrika</h3>
                  </ScrollReveal>
                  
                  <ScrollReveal delay={0.5}>
                    <div className="flex flex-col items-center mb-10">
                      <span className="text-white/40 text-sm uppercase tracking-[4px] font-bold mb-2">Mulai Dari</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-7xl md:text-8xl font-black premium-gradient-text tracking-tighter">Rp 5.000</span>
                        <span className="text-xl font-bold text-white/40">/kg</span>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.6}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12 w-full text-left">
                      {[
                        "Parfum Premium Grade A",
                        "Packing Rapi & Higienis",
                        "Estimasi Selesai Cepat",
                        "Layanan Antar Jemput"
                      ].map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-white/60 text-sm bg-white/5 py-3 px-5 rounded-2xl border border-white/5">
                          <CheckCircle2 size={18} className="text-[#60a5fa] shrink-0" />
                          <span className="font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.7}>
                    {/* UBAH: Button "Pesan Sekarang" di pricing → link ke WA. Ganti NOMOR_WA_PRICING di bawah dengan nomor WhatsApp kamu (contoh: 6281234567890) */}
                    <motion.a
                      href="https://wa.me/6281285183134?text=Halo%20saya%20mau%20order%20setrika%20uap"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-white text-[#020617] px-12 py-5 rounded-2xl font-black text-xl shadow-2xl shadow-white/10 w-full sm:w-auto min-w-[240px] inline-flex items-center justify-center gap-3"
                    >
                      <MessageCircle size={22} />
                      Pesan Sekarang
                    </motion.a>
                  </ScrollReveal>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <ScrollReveal>
                <h2 className="text-5xl font-bold mb-4 tracking-tighter">Apa Kata Mereka?</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="text-white/40 text-lg">Ribuan pelanggan puas telah membuktikan kualitas layanan kami.</p>
              </ScrollReveal>
            </div>

            {/* UBAH: Testimoni dibuat lebih realistis — detail spesifik, bukan generik */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  name: "Siti Rahayu", 
                  role: "Ibu Rumah Tangga · Bekasi", 
                  text: "Kemeja suami saya yang susah banget rapinya, sekali masuk sini langsung kinclong. Aromanya juga tahan sampe 2-3 hari. Udah langganan 3 bulan dan nggak mau pindah ke laundry lain.",
                  rating: 5
                },
                { 
                  name: "Rizky Firmansyah", 
                  role: "Staff HRD · Jakarta Selatan", 
                  text: "Awalnya skeptis soal express 24 jam, tapi beneran tepat waktu. Baju kerja saya selesai jam 7 pagi persis sebelum berangkat kantor. Pelayanannya juga ramah banget.",
                  rating: 5
                },
                { 
                  name: "Dewi Kusuma", 
                  role: "Pemilik Butik · Tangerang", 
                  text: "Saya sering titip baju display toko di sini. Hasilnya konsisten rapi dan nggak ada yang lecek. Harganya jauh lebih masuk akal dibanding laundry premium yang pernah saya coba sebelumnya.",
                  rating: 5
                }
              ].map((testi, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="glass-card p-10 rounded-[40px] relative h-full">
                    <Sparkles className="absolute top-6 right-8 text-[#60a5fa]/20" size={40} />
                    {/* Bintang rating */}
                    <div className="flex gap-1 mb-6">
                      {Array.from({ length: testi.rating }).map((_, s) => (
                        <span key={s} className="text-yellow-400 text-sm">★</span>
                      ))}
                    </div>
                    <p className="text-white/70 italic mb-8 leading-relaxed">"{testi.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6366f1] to-[#a855f7] flex items-center justify-center font-bold text-white">
                        {testi.name[0]}
                      </div>
                      <div>
                        <h4 className="font-bold text-white">{testi.name}</h4>
                        <p className="text-xs text-white/30 uppercase tracking-widest">{testi.role}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="faq" className="py-32 px-6 bg-[#020617]/50">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-12">
              <ScrollReveal direction="right">
                <h2 className="text-5xl font-bold mb-8 leading-tight tracking-tighter">Siap Untuk Pakaian <br/> <span className="premium-gradient-text">Rapi Sempurna?</span></h2>
              </ScrollReveal>
              <ScrollReveal direction="right" delay={0.1}>
                <p className="text-white/40 text-lg mb-12">Isi formulir atau hubungi kami langsung via WhatsApp untuk penjemputan sekarang juga.</p>
              </ScrollReveal>
              
              <div className="space-y-6">
                {[
                  { icon: Clock, label: "Jam Operasional", val: "Setiap Hari: 08:00 - 20:00" },
                  // UBAH: Ganti teks alamat di bawah dengan alamat bisnis kamu
                  { icon: Globe, label: "Lokasi", val: "Perum Mega Regency Blok H 43 No 72 Kec Serang Baru Kab Bekasi Jawa Barat" }
                ].map((info, i) => (
                  <ScrollReveal key={i} delay={0.2 + (i * 0.1)} direction="right">
                    <div className="flex items-center gap-5">
                      <div className="p-3 glass-card rounded-2xl">
                        <info.icon className="text-[#60a5fa]" />
                      </div>
                      <div>
                        <p className="text-[10px] text-white/30 uppercase tracking-[2px] font-bold">{info.label}</p>
                        <p className="font-semibold text-white/80">{info.val}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <ScrollReveal direction="left" delay={0.3}>
              <div className="glass-card p-10 rounded-[48px] shadow-2xl overflow-hidden">
                <form className="space-y-6 relative z-10">
                  <ScrollReveal delay={0.4}>
                    <div>
                      <label className="block text-xs font-bold text-white/30 uppercase tracking-widest mb-2">Nama Lengkap</label>
                      <input className="w-full bg-white/5 border border-white/10 text-white rounded-2xl h-14 px-6 focus:ring-2 focus:ring-blue-500/50 transition-all outline-none" placeholder="John Doe" />
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={0.5}>
                    <div>
                      <label className="block text-xs font-bold text-white/30 uppercase tracking-widest mb-2">WhatsApp</label>
                      <input className="w-full bg-white/5 border border-white/10 text-white rounded-2xl h-14 px-6 focus:ring-2 focus:ring-blue-500/50 transition-all outline-none" placeholder="0812xxxx" />
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={0.6}>
                    <div>
                      <label className="block text-xs font-bold text-white/30 uppercase tracking-widest mb-2">Pilih Layanan</label>
                      <select className="w-full bg-white/5 border border-white/10 text-white rounded-2xl h-14 px-6 focus:ring-2 focus:ring-blue-500/50 transition-all outline-none appearance-none">
                        <option className="bg-[#020617]">Paket Kiloan (Reguler)</option>
                        <option className="bg-[#020617]">Paket Express (24 Jam)</option>
                        <option className="bg-[#020617]">Langganan Bulanan</option>
                      </select>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={0.7}>
                    {/* UBAH: Ganti NOMOR_WA_FAQ di bawah dengan nomor WhatsApp kamu (contoh: 6281234567890) */}
                    <motion.a
                      href="https://wa.me/6281285183134?text=Halo%20saya%20mau%20order%20setrika%20uap"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-white text-[#020617] py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl"
                    >
                      <MessageCircle size={20} />
                      Pesan via WhatsApp
                    </motion.a>
                  </ScrollReveal>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <ScrollReveal>
            <motion.div 
              className="flex items-center gap-3 mb-8"
              whileHover={{ scale: 1.05 }}
            >
              <AnimatedLogo icon={Wind} size={24} featured />
              <span className="text-xl font-bold tracking-tighter premium-gradient-text">Setrika Express</span>
            </motion.div>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <nav className="flex flex-wrap justify-center gap-10 mb-12">
              {['Home', 'Services', 'Pricing', 'FAQ', 'Contact'].map(link => (
                <a key={link} href="#" className="text-[11px] font-bold text-white/30 hover:text-white transition-colors uppercase tracking-[2px]">{link}</a>
              ))}
            </nav>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex gap-4 mb-20">
              {[Globe, Share2, Mail].map((Soc, i) => (
                <motion.a 
                  key={i} 
                  href="#" 
                  whileHover={{ y: -5, background: 'linear-gradient(to right, #6366f1, #a855f7)', color: '#fff' }}
                  className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-white/50 transition-all"
                >
                  <Soc size={20} />
                </motion.a>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className="text-white/20 text-[11px] uppercase tracking-[2px] font-medium">© 2024 Setrika Uap Express. Premium Garment Care.</p>
          </ScrollReveal>
        </div>
      </footer>

      {/* Floating WhatsApp FAB */}
      {/* UBAH: Ganti NOMOR_WA_BUBBLE di bawah dengan nomor WhatsApp kamu (contoh: 6281234567890) */}
      <motion.a 
        href="https://wa.me/6281285183134?text=Halo%20saya%20mau%20order%20setrika%20uap"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1, rotate: 10 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-[60] w-16 h-16 bg-[#25D366] text-white rounded-full shadow-[0_8px_32px_rgba(37,211,102,0.3)] flex items-center justify-center overflow-hidden group border border-white/20"
      >
        <motion.div 
          className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-700"
        />
        <MessageCircle size={32} fill="white" className="relative z-10" />
      </motion.a>
    </div>
  );
};

export default App;