import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, ArrowRight, Phone, Mail } from 'lucide-react';

export default function App() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const links = ['WORK', 'ABOUT', 'CONTACT'];

  return (
    <div className="min-h-screen bg-transparent relative overflow-hidden font-sans">
      
      {/* Navigation Bar */}
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 md:top-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-[90%] sm:max-w-[600px] px-2 sm:px-4"
      >
        <div className="flex items-center justify-between bg-[#151b23]/60 backdrop-blur-2xl border border-white/10 rounded-full px-4 sm:px-8 py-2 md:py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative overflow-hidden">
          
          {/* Subtle inner glow for glass effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/10 to-transparent pointer-events-none"></div>

          {/* Logo */}
          <a href="#" className="relative z-10 text-white font-pixel text-base sm:text-xl tracking-widest hover:text-gray-300 transition-colors mt-0.5">
            AMAY_
          </a>
          
          {/* Links */}
          <div className="relative z-10 flex items-center gap-0.5 sm:gap-2">
            {links.map((link, index) => (
              <a 
                key={link}
                href={`#${link.toLowerCase()}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative px-2 sm:px-4 py-1.5 text-[10px] sm:text-[13px] font-medium tracking-wider transition-colors duration-300"
                style={{ color: hoveredIndex === index ? '#ffffff' : '#a3b1c6' }}
              >
                {hoveredIndex === index && (
                  <motion.div
                    layoutId="nav-hover"
                    className="absolute inset-0 bg-white/10 rounded-full -z-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {link}
              </a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Dark overlay for text readability */}
      <div className="fixed inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent -z-20 pointer-events-none"></div>

      {/* Hero Content */}
      <main className="relative z-10 flex flex-col justify-start sm:justify-center min-h-screen pt-20 sm:pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 w-full relative">
          {/* Decorative Circle from the image - Now absolute to scroll with hero */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
            className="absolute top-[30%] sm:top-[55%] md:top-[45%] lg:top-[40%] -translate-y-1/2 -right-10 sm:right-[-40px] md:right-[-80px] lg:right-[-100px] w-[180px] h-[180px] sm:w-[280px] sm:h-[280px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] rounded-full border-4 border-dotted border-white/70 bg-black/30 backdrop-blur-sm -z-10 pointer-events-none overflow-hidden flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            <img 
              src="https://msyieixqzxevdphwnihp.supabase.co/storage/v1/object/public/storeage/clearview-cleaned-1774537118687.png" 
              alt="Amay Portrait" 
              className="w-full h-full object-cover opacity-90"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[55%] sm:max-w-xl lg:max-w-2xl"
          >
            <h1 className="text-white font-pixel text-[28px] sm:text-5xl md:text-[80px] lg:text-[90px] leading-[1.1] tracking-tight drop-shadow-lg">
              MY NAME IS<br />AMAY
            </h1>
            
            <h2 className="text-[#ff6b00] font-sans text-xl sm:text-2xl md:text-[32px] lg:text-[36px] font-semibold mt-4 md:mt-6 tracking-tight drop-shadow-[0_0_15px_rgba(255,107,0,0.4)]">
              Founder of Bloom Studio
            </h2>
            
            <div className="flex flex-wrap gap-2 sm:gap-3 mt-6 md:mt-8">
              <div className="group flex items-center gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-[#1E1E1E]/90 hover:bg-[#0a0a0a]/90 border border-white/10 hover:border-white/20 backdrop-blur-md transition-all duration-300 cursor-pointer">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#ff6b00] shadow-[0_0_8px_1px_rgba(255,107,0,0.8)] group-hover:shadow-[0_0_12px_2px_rgba(255,107,0,1)] transition-all duration-300"></div>
                <span className="text-white/80 group-hover:text-white font-sans text-xs sm:text-base font-medium group-hover:font-semibold transition-all duration-300">Python</span>
              </div>
              <div className="group flex items-center gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-[#1E1E1E]/90 hover:bg-[#0a0a0a]/90 border border-white/10 hover:border-white/20 backdrop-blur-md transition-all duration-300 cursor-pointer">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#ff6b00] shadow-[0_0_8px_1px_rgba(255,107,0,0.8)] group-hover:shadow-[0_0_12px_2px_rgba(255,107,0,1)] transition-all duration-300"></div>
                <span className="text-white/80 group-hover:text-white font-sans text-xs sm:text-base font-medium group-hover:font-semibold transition-all duration-300">CSS</span>
              </div>
              <div className="group flex items-center gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-[#1E1E1E]/90 hover:bg-[#0a0a0a]/90 border border-white/10 hover:border-white/20 backdrop-blur-md transition-all duration-300 cursor-pointer">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#ff6b00] shadow-[0_0_8px_1px_rgba(255,107,0,0.8)] group-hover:shadow-[0_0_12px_2px_rgba(255,107,0,1)] transition-all duration-300"></div>
                <span className="text-white/80 group-hover:text-white font-sans text-xs sm:text-base font-medium group-hover:font-semibold transition-all duration-300">AI</span>
              </div>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-10 md:mt-14 bg-[#ff6b00] text-black font-mono text-sm md:text-base tracking-widest px-8 py-4 rounded-xl hover:bg-[#ff8533] transition-colors duration-300 shadow-[0_0_20px_rgba(255,107,0,0.3)]"
            >
              INITIATE_UPLINK
            </motion.button>
          </motion.div>
        </div>

        {/* Infinite Moving Cards / Tech Marquee - Now Full Width */}
        <div className="mt-20 md:mt-32 w-full overflow-hidden relative group/marquee">
            <div className="flex w-max">
              <motion.div 
                className="flex gap-3 md:gap-6 px-4"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ 
                  duration: 30, 
                  repeat: Infinity, 
                  ease: "linear" 
                }}
              >
                {[
                  { name: 'HTML', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
                  { name: 'CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
                  { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
                  { name: 'C++', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
                  { name: 'PYTHON', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
                  { name: 'HTML', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
                  { name: 'CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
                  { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
                  { name: 'C++', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
                  { name: 'PYTHON', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
                ].map((tech, i) => (
                  <div 
                    key={i} 
                    className="flex items-center gap-2 md:gap-3 bg-[#151b23]/40 backdrop-blur-md border border-white/10 rounded-xl px-3 py-2 md:px-5 md:py-3 min-w-[100px] md:min-w-[160px] group hover:border-[#ff6b00]/50 transition-all duration-300"
                  >
                    <div className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center bg-white/5 rounded-lg p-1 group-hover:bg-white/10 transition-colors">
                      <img 
                        src={tech.logo} 
                        alt={tech.name} 
                        className="w-full h-full object-contain" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="text-white/60 group-hover:text-white font-mono text-[10px] md:text-sm tracking-widest transition-colors">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>
            {/* Fading edges */}
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black via-black/50 to-transparent pointer-events-none z-10"></div>
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black via-black/50 to-transparent pointer-events-none z-10"></div>
          </div>
      </main>
      
      {/* Section Divider */}
      <div className="px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="h-px bg-gradient-to-r from-transparent via-[#ff6b00]/30 to-transparent w-full"></div>
      </div>

      {/* Work Section */}
      <section id="work" className="relative z-10 min-h-screen px-6 md:px-12 lg:px-16 py-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-white font-pixel text-4xl md:text-6xl mb-4">Work</h2>
          <p className="text-gray-400 font-sans text-lg md:text-xl">A few things I've built and the stories behind them.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Project 1: Sutraa */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group bg-[#151b23]/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col h-full"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="mt-2 w-2 h-2 rounded-full bg-[#ff6b00] shadow-[0_0_8px_1px_rgba(255,107,0,0.8)]"></div>
              <div>
                <a href="https://lmr-vs43.github.io/sutraa-2/" target="_blank" rel="noopener noreferrer" className="block">
                  <h3 className="text-white group-hover:text-[#ff6b00] transition-colors duration-300 font-mono text-xl md:text-2xl lg:text-3xl leading-tight mb-2">
                    Sutraa – Fashion E-Commerce Website
                  </h3>
                </a>
                <p className="text-gray-500 font-sans text-sm uppercase tracking-wider">Web Development</p>
              </div>
            </div>
            
            <div className="space-y-4 text-gray-400 font-sans text-base md:text-lg leading-relaxed mb-8 flex-grow">
              <p>
                Sutraa is a handcrafted ethnic fashion brand offering pieces like tie-dye pullovers, block-print tops, hand-embroidered kurtis, and flowing cotton dresses — clothing made with intention and natural fabrics.
              </p>
              <p>
                I built their complete e-commerce website: product listings with quick-view modals, a responsive layout, image galleries, and WhatsApp-integrated contact — giving the brand a clean online presence that matches the care put into their clothing.
              </p>
            </div>

            <a 
              href="https://lmr-vs43.github.io/sutraa-2/" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#ff6b00] font-semibold hover:text-[#ff8533] transition-colors group/link"
            >
              <ExternalLink size={18} />
              <span>Visit Sutraa</span>
              <ArrowRight size={18} className="ml-1 transition-transform group-hover/link:translate-x-1" />
            </a>
          </motion.div>

          {/* Project 2: ElectricLab */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group bg-[#151b23]/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col h-full"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="mt-2 w-2 h-2 rounded-full bg-[#ff6b00] shadow-[0_0_8px_1px_rgba(255,107,0,0.8)]"></div>
              <div>
                <a href="https://eleclibrary.vercel.app/?_vercel_share=4ytjGiTf78nFfn3NNfNeNYAv57A3HQjM" target="_blank" rel="noopener noreferrer" className="block">
                  <h3 className="text-white group-hover:text-[#ff6b00] transition-colors duration-300 font-mono text-xl md:text-2xl lg:text-3xl leading-tight mb-2">
                    ElectricLab (ElecLibrary) – Student Notes Platform
                  </h3>
                </a>
                <p className="text-gray-500 font-sans text-sm uppercase tracking-wider">Web Development · Student Project</p>
              </div>
            </div>
            
            <div className="space-y-4 text-gray-400 font-sans text-base md:text-lg leading-relaxed mb-8 flex-grow">
              <p>
                Being a Diploma Electrical student, I saw firsthand how hard it was for first-year students to find good notes and study material in one place. So I built it myself.
              </p>
              <p>
                ElecLibrary is a web platform designed specifically for FY Electrical Engineering students — a centralized library where they can access notes, resources, and study material without the usual hassle. Built and deployed on Vercel.
              </p>
            </div>

            <a 
              href="https://eleclibrary.vercel.app/?_vercel_share=4ytjGiTf78nFfn3NNfNeNYAv57A3HQjM" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#ff6b00] font-semibold hover:text-[#ff8533] transition-colors group/link"
            >
              <ExternalLink size={18} />
              <span>Visit ElecLibrary</span>
              <ArrowRight size={18} className="ml-1 transition-transform group-hover/link:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="h-px bg-gradient-to-r from-transparent via-[#ff6b00]/30 to-transparent w-full"></div>
      </div>

      {/* About Section */}
      <section id="about" className="relative z-10 min-h-screen flex items-center px-6 md:px-12 lg:px-16 py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 w-full items-center">
          
          {/* Text Column */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="flex items-center gap-4 mb-6 md:mb-8">
              <div className="w-12 h-[2px] bg-[#ff6b00]"></div>
              <span className="text-[#ff6b00] font-mono tracking-widest text-sm md:text-base uppercase">SYSTEM_INFO</span>
            </div>
            
            <h2 className="text-white font-sans font-bold text-4xl sm:text-6xl md:text-7xl lg:text-[80px] leading-[1.1] tracking-tight drop-shadow-lg mb-8 md:mb-12">
              About<br/>The<br/>Builder.
            </h2>

            <div className="font-mono text-[#b36b22] text-xs md:text-sm leading-relaxed flex flex-col gap-1">
              <p>&gt; INITIALIZING PROFILE...</p>
              <p>&gt; LOAD: ELEC_ENG_SEM_4</p>
              <p>&gt; LOAD: WEB_DEV_MODULE</p>
              <p>&gt; LOAD: AI_GENERALIST</p>
              <p>&gt; STATUS: ONLINE</p>
            </div>
          </motion.div>

          {/* Card Column */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-7 bg-[#151b23]/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-10 lg:p-12 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
          >
            <div className="space-y-6 md:space-y-8 text-gray-400 font-sans text-base md:text-lg leading-relaxed">
              <p>
                <span className="text-white font-semibold">I'm a Diploma Electrical Engineering student</span> currently in my 4th semester — someone who finds the same thrill in debugging a circuit as in debugging code.
              </p>
              <p>
                On the professional side, I work with <span className="text-[#ff6b00] font-semibold">Sutraa</span> as a web developer, building real-world products and growing my craft with every project. I also built <span className="text-white font-semibold">ElectricLab</span> — a web platform I created to help first-year Electrical students access notes and study resources easily, because I remember how tough that first year can be.
              </p>
              <p>
                Beyond the technical work, I'm genuinely fascinated by Artificial Intelligence. I call myself a curious AI generalist — someone who doesn't just use AI tools, but thinks deeply about how they work, where they're heading, and how to weave them into the things I build.
              </p>
              <p>
                Whether it's writing clean code, designing a useful web experience, or exploring what AI can do next — I'm most alive when I'm building something from nothing.
              </p>
            </div>
          </motion.div>

        </div>
      </section>
      
      {/* Section Divider */}
      <div className="px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="h-px bg-gradient-to-r from-transparent via-[#ff6b00]/30 to-transparent w-full"></div>
      </div>
      
      {/* Contact Section */}
      <section id="contact" className="relative z-10 px-6 md:px-12 lg:px-16 py-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-white font-pixel text-4xl md:text-6xl mb-4">Contact</h2>
          <p className="text-gray-400 font-sans text-lg md:text-xl max-w-2xl">
            I'm always open to new projects, collaborations, or just a good conversation about tech and AI. Feel free to reach out — I usually respond pretty quickly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Phone Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group bg-[#151b23]/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col"
          >
            <div className="flex items-center gap-6 mb-6">
              <div className="w-14 h-14 rounded-full bg-[#ff6b00]/10 border border-[#ff6b00]/20 flex items-center justify-center shadow-[0_0_15px_rgba(255,107,0,0.2)]">
                <Phone className="text-[#ff6b00]" size={24} />
              </div>
              <div>
                <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mb-1">PHONE</p>
                <h3 className="text-white font-sans font-bold text-xl md:text-2xl lg:text-3xl tracking-tight">
                  +91 99308 2469
                </h3>
              </div>
            </div>
            <p className="text-gray-400 font-sans text-base md:text-lg mb-8">
              Best for quick chats or WhatsApp messages. I'm usually available during business hours.
            </p>
            <a 
              href="tel:+91993082469" 
              className="mt-auto inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl py-4 text-white font-semibold transition-all duration-300 group/btn"
            >
              <span>Call Now</span>
              <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" />
            </a>
          </motion.div>

          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group bg-[#151b23]/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col"
          >
            <div className="flex items-center gap-6 mb-6">
              <div className="w-14 h-14 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <Mail className="text-[#3b82f6]" size={24} />
              </div>
              <div>
                <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mb-1">EMAIL</p>
                <h3 className="text-white font-sans font-bold text-xl md:text-2xl lg:text-3xl tracking-tight break-all">
                  amayrawool43@gmail.com
                </h3>
              </div>
            </div>
            <p className="text-gray-400 font-sans text-base md:text-lg mb-8">
              For project inquiries, collaborations, or anything detailed. I'll get back to you within 24 hours.
            </p>
            <a 
              href="mailto:amayrawool43@gmail.com" 
              className="mt-auto inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl py-4 text-white font-semibold transition-all duration-300 group/btn"
            >
              <span>Send Email</span>
              <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer / Back to Top */}
      <footer className="relative z-10 px-6 py-16 border-t border-white/10 bg-black/40 backdrop-blur-md flex flex-col items-center gap-8">
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ y: -5, scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all duration-300"
        >
          <ArrowRight size={24} className="-rotate-90" />
        </motion.button>
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-400 font-mono text-[11px] md:text-xs tracking-[0.3em] uppercase">
            © 2026 AMAY_ ALL_SYSTEMS_OPERATIONAL
          </p>
          <div className="w-12 h-0.5 bg-[#ff6b00] rounded-full shadow-[0_0_10px_rgba(255,107,0,0.5)]"></div>
        </div>
      </footer>

      {/* Background Video */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="fixed inset-0 w-full h-full object-cover -z-30"
      >
        <source src="https://msyieixqzxevdphwnihp.supabase.co/storage/v1/object/public/storeage/From%20Main%20Klickpin%20CF-%20Video%20Pinterest%20-%203f5pWGjgL.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
