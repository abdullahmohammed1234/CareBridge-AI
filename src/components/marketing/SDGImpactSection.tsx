import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { Globe, Heart, Shield, Zap } from 'lucide-react';

export function SDGImpactSection() {
  return (
    <section className="py-32 bg-teal-900 text-white relative overflow-hidden">
      {/* Abstract background map/circles */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
          <circle cx="500" cy="500" r="400" fill="none" stroke="white" strokeWidth="1" strokeDasharray="10 10" />
          <circle cx="500" cy="500" r="300" fill="none" stroke="white" strokeWidth="1" strokeDasharray="5 5" />
          <path d="M100,500 Q300,100 500,500 T900,500" fill="none" stroke="white" strokeWidth="1" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="text-teal-400 border-teal-400/30 uppercase tracking-[0.2em] font-black px-4 py-1">
                UN Goal 3 Focus
              </Badge>
              <h2 className="text-5xl md:text-8xl font-black font-heading tracking-tighter italic leading-[0.9]">
                Health is a <br /> <span className="text-teal-400 underline decoration-teal-400/30 underline-offset-8">Human Right</span>.
              </h2>
            </div>
            
            <p className="text-xl text-teal-100/70 leading-relaxed font-sans max-w-xl">
              CareBridge AI is built on the belief that geography shouldn't determine destiny. We align with the United Nations Sustainable Development Goal 3 to ensure healthy lives and promote well-being for all at all ages.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
              {[
                { icon: <Globe />, title: "Remote Access", desc: "Serving regions with zero connectivity via EdgeAI." },
                { icon: <Heart />, title: "Maternal Health", desc: "Specialized guidance for pre- and post-natal care." },
                { icon: <Shield />, title: "Medical Safety", desc: "Verified protocols matched with local clinic data." },
                { icon: <Zap />, title: "Instant Response", desc: "Reducing primary health diagnostic time by 80%." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-teal-400 group-hover:bg-teal-400 group-hover:text-teal-900 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-black font-heading uppercase text-sm tracking-widest">{item.title}</h4>
                    <p className="text-sm text-teal-100/50 mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex-1 w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square md:aspect-auto md:h-[600px] rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200" 
                alt="SDG Impact" 
                className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-950/20 to-transparent flex flex-col justify-end p-12">
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-20 h-20 rounded-full border-4 border-teal-500 flex items-center justify-center font-black text-2xl font-heading">
                    94%
                  </div>
                  <div>
                    <p className="text-xl font-black font-heading">Trust Score</p>
                    <p className="text-teal-100/50 text-sm">Validating accuracy in rural clinics</p>
                  </div>
                </div>
                <div className="p-8 bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/10">
                  <p className="text-lg font-medium italic leading-relaxed text-teal-50">
                    "This isn't just software; it's a lifeline for my village. We used to travel 4 hours for basic triage. Now we have answers in minutes."
                  </p>
                  <div className="flex items-center gap-4 mt-6">
                    <div className="w-12 h-12 rounded-full bg-teal-400 overflow-hidden">
                       <img src="https://i.pravatar.cc/150?u=aminu" alt="Testimonial" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <p className="font-bold">Dr. Emmanuel Mensah</p>
                      <p className="text-teal-400 text-xs font-bold uppercase tracking-widest">Regional Health Director</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
