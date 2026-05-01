import { Stethoscope, Twitter, Github, Linkedin, Mail, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export function MarketingFooter() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-32 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
                <Stethoscope size={24} />
              </div>
              <h1 className="text-xl font-black tracking-tighter text-gray-900 uppercase">
                CareBridge<span className="text-teal-600">AI</span>
              </h1>
            </div>
            <p className="text-gray-500 font-medium leading-relaxed max-w-xs">
              Bridging the healthcare gap for underserved communities through accessible AI innovation.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                <motion.a 
                  key={i}
                  href="#" 
                  whileHover={{ y: -3 }}
                  className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-900 mb-8 font-heading">Solutions</h4>
            <ul className="space-y-4">
              {['Symptom Checker', 'Clinic Finder', 'Emergency Mode', 'Health Education', 'NGO Enterprise'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 font-bold hover:text-teal-600 transition-colors uppercase text-xs tracking-widest">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-900 mb-8 font-heading">Impact</h4>
            <ul className="space-y-4">
              {['SDG Alignment', 'Humanitarian Mission', 'Accessibility Report', 'Global Partnerships', 'Ethics & Trust'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 font-bold hover:text-teal-600 transition-colors uppercase text-xs tracking-widest">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-900 mb-8 font-heading">Newsletter</h4>
            <p className="text-sm font-bold text-gray-400 mb-4 tracking-tight">Stay updated with our progress in global health accessibility.</p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-xs font-black tracking-widest placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500/20 group-hover:border-teal-200 transition-all"
              />
              <button className="absolute right-2 top-2 h-10 w-10 bg-teal-600 rounded-xl text-white flex items-center justify-center hover:bg-teal-700 transition-colors">
                <Mail size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-gray-100 opacity-60">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">
            © 2026 CAREBRIDGE AI • PART OF THE HUMANITARIAN TECH GROUP
          </p>
          <div className="flex gap-12">
            {['Privacy Policy', 'Terms of Service', 'Security', 'Cookies'].map((item) => (
              <a key={item} href="#" className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-teal-600 transition-colors">{item}</a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Globe size={14} className="text-gray-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">English • World</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
