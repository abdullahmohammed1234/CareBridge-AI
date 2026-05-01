import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
  org: string;
  avatar: string;
  delay?: number;
}

export function TestimonialCard({ quote, author, role, org, avatar, delay = 0 }: TestimonialProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-white p-8 md:p-12 rounded-[48px] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
    >
      <div className="space-y-6">
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />)}
        </div>
        <div className="relative">
          <Quote className="absolute -top-4 -left-4 text-teal-100 h-12 w-12 -z-10" />
          <p className="text-xl md:text-2xl font-serif italic text-gray-800 leading-relaxed relative z-10">
            "{quote}"
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-4 mt-10">
        <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg">
          <img src={avatar} alt={author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div>
          <h4 className="font-black font-heading text-gray-900 tracking-tight uppercase text-sm">{author}</h4>
          <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mt-0.5">{role}</p>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{org}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function CTASection({ onStart }: { onStart: () => void }) {
  return (
    <section className="py-40 bg-[#FDFCFB]">
      <div className="container mx-auto px-6">
        <div className="relative rounded-[4rem] bg-teal-600 overflow-hidden py-24 px-6 md:px-20 text-center">
          {/* Background visuals */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
             <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
             <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-400/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
          </div>

          <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-8xl font-black font-heading text-white tracking-tighter leading-[0.9]">
              Start Scaling <br /> <span className="italic">Impact</span> Today.
            </h2>
            <p className="text-xl text-teal-50 font-medium leading-relaxed">
              Join 50+ humanitarian organizations using CareBridge AI to deliver healthcare access to the next billion.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onStart}
                className="h-20 px-16 bg-white rounded-full text-teal-600 text-2xl font-black shadow-2xl shadow-teal-950/20 hover:bg-teal-50 transition-colors"
                id="cta-bottom-main"
              >
                Launch Platform
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="h-20 px-12 border-2 border-white/30 rounded-full text-white text-xl font-bold bg-transparent hover:bg-white/10 transition-colors"
                id="cta-bottom-secondary"
              >
                Talk to Sales
              </motion.button>
            </div>
            
            <div className="pt-12 flex flex-wrap justify-center gap-x-12 gap-y-6 opacity-60">
                <span className="text-xs font-black uppercase tracking-[0.3em] text-white">Security Verified</span>
                <span className="text-xs font-black uppercase tracking-[0.3em] text-white">HIPAA Baseline</span>
                <span className="text-xs font-black uppercase tracking-[0.3em] text-white">Open Source DNA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
