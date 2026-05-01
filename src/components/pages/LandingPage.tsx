import { motion } from 'motion/react';
import { HeroSection } from '../marketing/HeroSection';
import { FeatureCard, StatsCounter } from '../marketing/FeatureCard';
import { SDGImpactSection } from '../marketing/SDGImpactSection';
import { TestimonialCard, CTASection } from '../marketing/CTASection';
import { FAQSection } from '../marketing/FAQSection';
import { MarketingFooter } from '../marketing/Footer';
import { 
  Zap, 
  WifiOff, 
  Siren, 
  Stethoscope, 
  MapPin, 
  Pill, 
  LayoutDashboard, 
  Smartphone,
  ShieldCheck,
  CheckCircle,
  Globe
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <div className="bg-[#FDFCFB] min-h-screen font-sans selection:bg-teal-100 selection:text-teal-900">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100/50">
        <div className="container mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
              <Stethoscope size={24} />
            </div>
            <h1 className="text-xl font-black tracking-tighter text-gray-900 uppercase">
              CareBridge<span className="text-teal-600">AI</span>
            </h1>
          </div>
          
          <nav className="hidden lg:flex items-center gap-12">
            {['Impact', 'Features', 'Technology', 'Testimonials', 'FAQ'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`} 
                className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 hover:text-teal-600 transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
             <button onClick={onStart} className="px-6 h-12 bg-gray-900 hover:bg-teal-600 text-white rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 shadow-xl shadow-gray-900/10">
               Get Started
             </button>
          </div>
        </div>
      </header>

      <main>
        <HeroSection onStart={onStart} />

        <section id="stats" className="py-24 border-y border-gray-100 bg-white">
           <div className="container mx-auto px-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                 <StatsCounter value="50k" suffix="+" label="Lives Impacted" delay={0.1} />
                 <StatsCounter value="120" suffix="" label="Countries Supported" delay={0.2} />
                 <StatsCounter value="100" suffix="+" label="Languages" delay={0.3} />
                 <StatsCounter value="0" prefix="$" label="Cost to End-User" delay={0.4} />
              </div>
           </div>
        </section>

        <section id="impact">
          <SDGImpactSection />
        </section>

        <section id="features" className="py-32 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
              <div className="space-y-4">
                <Badge variant="outline" className="text-teal-600 border-teal-200 bg-teal-50 uppercase tracking-[0.2em] font-black px-4 py-1">
                  Capabilities
                </Badge>
                <h2 className="text-5xl md:text-7xl font-black font-heading tracking-tighter leading-none">
                  Advanced Health Tech <br /> <span className="text-teal-600 italic">For All.</span>
                </h2>
              </div>
              <p className="text-xl text-gray-500 font-medium max-w-sm leading-relaxed mb-4">
                We've miniaturized complex medical intelligence to work on any mobile device.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Zap size={32} />} 
                title="AI Symptom Check" 
                description="Instant, clinically-validated guidance in 100+ languages powered by Gemini AI. Understand symptoms without clinical jargon."
                color="teal"
                delay={0.1}
              />
              <FeatureCard 
                icon={<WifiOff size={32} />} 
                title="Offline Reliability" 
                description="Zero connection? No problem. Our local-first sync engine keeps critical health data accessible anywhere on Earth."
                color="blue"
                delay={0.2}
              />
              <FeatureCard 
                icon={<SiloIcon />} 
                title="Clinic Finder" 
                description="Verified database of regional clinics and hospitals. Works offline using optimized vector maps for medical centers."
                color="purple"
                delay={0.3}
              />
              <FeatureCard 
                icon={<Siren size={32} />} 
                title="Emergency Assist" 
                description="One-tap protocols for first aid and critical situations. Direct line to local authorities and aid organizations."
                color="orange"
                delay={0.4}
              />
              <FeatureCard 
                icon={<Pill size={32} />} 
                title="Meds Compliance" 
                description="Smart reminders and adherence tracking. Visual guidance to ensure medications are taken correctly every time."
                color="teal"
                delay={0.5}
              />
              <FeatureCard 
                icon={<Globe size={32} />} 
                title="Multilingual" 
                description="Seamlessly bridge language barriers. Accessible via voice commands for low-literacy environments."
                color="blue"
                delay={0.6}
              />
            </div>
          </div>
        </section>

        <section id="technology" className="py-32 bg-gray-900 text-white overflow-hidden">
          <div className="container mx-auto px-6">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div className="space-y-12">
                   <div className="space-y-4">
                      <h3 className="text-4xl md:text-6xl font-black font-heading tracking-tighter italic text-teal-400">Low Bandwidth. <br /> High Impact.</h3>
                      <p className="text-xl text-white/60 font-medium leading-relaxed max-w-md">
                        Our proprietary sync engine allows massive health knowledge bases to be distilled into lightweight updates for regions with poor cellular infra.
                      </p>
                   </div>
                   
                   <div className="space-y-8">
                      {[
                        { title: "Edge AI Processing", val: 85 },
                        { title: "Bandwidth Compression", val: 92 },
                        { title: "Device Compatibility", val: 98 }
                      ].map((item, i) => (
                        <div key={i} className="space-y-2">
                           <div className="flex justify-between items-end">
                              <span className="text-xs font-black uppercase tracking-widest">{item.title}</span>
                              <span className="text-teal-400 font-black">{item.val}%</span>
                           </div>
                           <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: `${item.val}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: i * 0.2 }}
                                className="h-full bg-teal-400" 
                              />
                           </div>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="relative">
                   <div className="relative aspect-square md:aspect-[4/3] rounded-[3rem] overflow-hidden bg-teal-500/10 border border-white/5 flex items-center justify-center p-12">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 opacity-20"
                      >
                         <svg viewBox="0 0 500 500" className="w-full h-full text-teal-500 p-20">
                            <circle cx="250" cy="250" r="240" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                            <circle cx="250" cy="250" r="200" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="10 10" />
                         </svg>
                      </motion.div>
                      
                      <div className="grid grid-cols-2 gap-4 relative z-10">
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2rem] text-center">
                           <Smartphone className="mx-auto mb-4 text-teal-400" />
                           <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">Android 5.0+</p>
                           <p className="text-xs font-bold">Universal access</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2rem] text-center mt-8">
                           <WifiOff className="mx-auto mb-4 text-teal-400" />
                           <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">Offline</p>
                           <p className="text-xs font-bold">ResilientCore™</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2rem] text-center -mt-8">
                           <ShieldCheck className="mx-auto mb-4 text-teal-400" />
                           <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">Secure</p>
                           <p className="text-xs font-bold">Local Encryption</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2rem] text-center">
                           <CheckCircle className="mx-auto mb-4 text-teal-400" />
                           <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">Validated</p>
                           <p className="text-xs font-bold">NGO Certified</p>
                        </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </section>

        <section id="showcase" className="py-32 bg-[#FDFCFB]">
           <div className="container mx-auto px-6 space-y-20">
              <div className="text-center space-y-6">
                <h2 className="text-5xl md:text-7xl font-black font-heading text-gray-900 tracking-tighter leading-none">
                  Designed for <br /> <span className="text-teal-600 underline underline-offset-8 decoration-teal-200">The Field.</span>
                </h2>
                <p className="text-xl text-gray-500 font-medium max-w-2xl mx-auto">
                  A premium interface built for high stress, variable light, and mission-critical speed.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                 <MockupCard 
                   title="Unified Dashboard" 
                   img="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=600" 
                 />
                 <MockupCard 
                   title="AI Assistant" 
                   img="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600" 
                   className="lg:mt-12"
                 />
                 <MockupCard 
                   title="Emergency Mode" 
                   img="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&q=80&w=600" 
                 />
              </div>
           </div>
        </section>

        <section id="testimonials" className="py-32 bg-gray-50 overflow-hidden">
          <div className="container mx-auto px-6 mb-20 flex flex-col md:flex-row justify-between items-end gap-8">
             <div className="space-y-4">
                <Badge variant="outline" className="text-teal-600 border-teal-200 bg-teal-50 uppercase tracking-[0.2em] font-black px-4 py-1">
                  Global Voices
                </Badge>
                <h2 className="text-5xl md:text-7xl font-black font-heading tracking-tighter leading-none">
                  Trusted by <br /> <span className="text-gray-900 italic underline decoration-gray-200">The Frontlines.</span>
                </h2>
             </div>
             <div className="flex gap-4">
                {/* nav arrows if needed */}
             </div>
          </div>

          <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
            <TestimonialCard 
              quote="CareBridge was the only tool that worked when we were deep in the Lake Chad region. Our paramedics used the first-aid module offline to stabilize three critical patients."
              author="Dr. Aisha Bello"
              role="Medical Director"
              org="Frontier Health NGO"
              avatar="https://i.pravatar.cc/150?u=aisha"
              delay={0.1}
            />
            <TestimonialCard 
              quote="The multilingual support is why we chose CareBridge. Being able to provide guidance in regional Swahili dialects changed the game for our clinic intake."
              author="Omar S."
              role="Community Liaison"
              org="Global Health Alliance"
              avatar="https://i.pravatar.cc/150?u=omar"
              delay={0.2}
            />
          </div>
        </section>

        <FAQSection />

        <CTASection onStart={onStart} />
      </main>

      <MarketingFooter />
    </div>
  );
}

function MockupCard({ title, img, className = "" }: { title: string, img: string, className?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative group cursor-pointer ${className}`}
    >
      <div className="relative overflow-hidden rounded-[4rem] border-8 border-white bg-white shadow-2xl group-hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] transition-all duration-700 aspect-[5/6]">
        <img src={img} alt={title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-700" />
        <div className="absolute bottom-10 left-10 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
           <p className="text-white text-xs font-black uppercase tracking-[0.2em]">{title}</p>
        </div>
      </div>
    </motion.div>
  );
}

function SiloIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
