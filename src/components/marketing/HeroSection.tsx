import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Stethoscope, ShieldCheck, Globe } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function HeroSection({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-32 overflow-hidden bg-[#FDFCFB]">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] right-[-10%] w-[60%] h-[80%] bg-teal-50 rounded-full blur-[120px] opacity-60" 
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, -5, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[70%] bg-blue-50 rounded-full blur-[100px] opacity-40" 
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-100 text-teal-700 text-sm font-semibold tracking-wide">
              <Badge variant="outline" className="bg-teal-600 text-white border-none text-[10px] h-5 px-1.5 font-bold">NEW</Badge>
              AI-Powered Accessibility for SDG 3
            </div>
            
            <h1 className="text-5xl md:text-7xl font-heading font-black text-gray-900 leading-[1.1] tracking-tighter">
              Bridges for <span className="text-teal-600 italic">Humanity</span>, <br />
              Powered by <span className="relative inline-block">
                CareAI
                <motion.span 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 1, duration: 1 }}
                  className="absolute bottom-1 left-0 h-2 bg-teal-200 -z-10"
                />
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-lg leading-relaxed font-sans font-medium">
              Democratizing world-class healthcare guidance for underserved communities. Accurate, multilingual, and works even in zero-bandwidth environments.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                onClick={onStart}
                size="lg" 
                className="group h-16 px-10 rounded-full bg-teal-600 hover:bg-teal-700 text-lg font-bold shadow-xl shadow-teal-200 transition-all duration-300 active:scale-95"
                id="hero-cta-main"
              >
                Access Platform <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="h-16 px-10 rounded-full border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-lg font-bold shadow-sm transition-all duration-300"
                id="hero-cta-secondary"
              >
                Read Impact Report
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-8">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="w-12 h-12 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center overflow-hidden shadow-sm"
                  >
                    <img src={`https://i.pravatar.cc/150?u=care${i}`} alt="user" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </motion.div>
                ))}
                <div className="w-12 h-12 rounded-full border-2 border-white bg-teal-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">+1.2k</div>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest font-heading">Empowering Global Health</p>
                <div className="flex items-center gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <motion.div key={i} animate={{ scale: [1, 1.2, 1] }} transition={{ delay: i * 0.2, repeat: Infinity, duration: 2 }}>
                       <Stethoscope size={14} className="text-teal-500 fill-teal-500" />
                    </motion.div>
                  ))}
                  <span className="text-xs font-bold text-gray-900 ml-2">4.9/5 by NGO Partners</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative z-10 overflow-hidden rounded-[3rem] shadow-[0_40px_100px_-15px_rgba(13,148,150,0.3)] border-8 border-white bg-white">
              <img 
                src="https://images.openai.com/static-rsc-4/dgvFa6kmZE97iRDytcpbFvaEhzZfdV5VP8rqx4g3Y-prThVgIYT8lI8eZloT66EG7XRowcfFXHG93bdKfmHIsfLCOj11BRFYChHKsgWpaf9n8KTXIuCLd7m1Hlh7S1YzU2AqDS02jbQZWYmNc__4BYnaB8ew10Cqb_uRApTvDHAINVaq4QyVKuoE07Z2UeH2?purpose=fullsize" 
                alt="CareBridge Dashboard Preview" 
                className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 via-transparent to-transparent flex flex-col justify-end p-12">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6"
                >
                  <p className="text-white/80 text-xs font-black uppercase tracking-widest mb-2">Live Impact Metric</p>
                  <div className="flex justify-between items-end">
                    <div>
                        <h4 className="text-white text-3xl font-black font-heading leading-none">8.2k</h4>
                        <p className="text-white/60 text-xs font-bold mt-1 uppercase tracking-tighter">Healthy Recoveries Assisted</p>
                    </div>
                    <div className="w-24 h-12">
                        <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                            <motion.path 
                                d="M0,35 Q20,30 40,15 T100,5" 
                                fill="none" 
                                stroke="#2DD4BF" 
                                strokeWidth="4" 
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 2, delay: 1.2 }}
                            />
                        </svg>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Floating UI Elements */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 z-20 bg-white p-4 rounded-2xl shadow-xl shadow-teal-900/5 flex items-center gap-3 border border-gray-100"
            >
              <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center text-teal-600">
                <Globe size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Local Support</p>
                <p className="text-xs font-black text-gray-900 leading-none">100+ Dialects</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-8 -right-8 z-20 bg-white p-4 rounded-2xl shadow-xl shadow-blue-900/5 flex items-center gap-3 border border-gray-100"
            >
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Medical Safety</p>
                <p className="text-xs font-black text-gray-900 leading-none">Verified Guidance</p>
              </div>
            </motion.div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-radial from-teal-500/20 to-transparent blur-[120px] -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
