import { useState } from 'react';
import { Search, ChevronRight, Activity, Zap, Flame, Wind, Droplets, HeartPulse } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { motion, AnimatePresence } from 'motion/react';

const GUIDES = [
  {
    id: 'cpr',
    title: 'CPR (Adult)',
    category: 'Life Support',
    icon: <HeartPulse />,
    color: 'bg-red-50 text-red-600',
    steps: [
      'Check the scene for safety.',
      'Check for responsiveness (Tap and shout).',
      'Call emergency services (911).',
      'Place heel of one hand in center of chest, other hand on top.',
      'Push hard and fast (100-120 bpm, 2 inches deep).',
      'Continue until professional help arrives.'
    ]
  },
  {
    id: 'choking',
    title: 'Choking (Heimlich)',
    category: 'Emergency',
    icon: <Wind />,
    color: 'bg-blue-50 text-blue-600',
    steps: [
        'Stand behind the person.',
        'Wrap your arms around their waist.',
        'Make a fist and place it just above the navel.',
        'Perform quick, upward thrusts.',
        'Repeat until the object is forced out.'
    ]
  },
  {
    id: 'bleeding',
    title: 'Severe Bleeding',
    category: 'Trauma',
    icon: <Droplets />,
    color: 'bg-rose-50 text-rose-600',
    steps: [
        'Put on gloves if available.',
        'Apply direct pressure with a clean cloth.',
        'Do not remove blood-soaked bandages; add more on top.',
        'If bleeding doesn\'t stop, apply a tourniquet above the wound.',
        'Keep the victim warm.'
    ]
  },
  {
    id: 'burns',
    title: 'Severe Burns',
    category: 'Trauma',
    icon: <Flame />,
    color: 'bg-orange-50 text-orange-600',
    steps: [
        'Stop the burning process.',
        'Run cool (not cold) water over the burn for 10-20 mins.',
        'Remove restrictive clothing/jewelry before swelling.',
        'Cover loosely with sterile dressing.',
        'Seek immediate medical help for deep/large burns.'
    ]
  }
];

export default function FirstAidGuides() {
  const [search, setSearch] = useState('');
  const [selectedGuide, setSelectedGuide] = useState<typeof GUIDES[0] | null>(null);

  const filtered = GUIDES.filter(g => g.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
         <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter flex items-center gap-2 whitespace-nowrap">
            <Zap size={24} className="text-yellow-500" /> First Aid Vital Guides
         </h3>
         <div className="relative flex-1 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={16} />
            <Input 
                placeholder="Search guide..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9 h-10 rounded-xl bg-white border-gray-100 text-xs"
            />
         </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((guide) => (
            <Dialog key={guide.id}>
              <DialogTrigger
                render={
                  <button
                    type="button"
                    className="p-0 rounded-[28px] bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-red-100 transition-all cursor-pointer group text-left w-full overflow-hidden"
                  >
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-5 flex items-center gap-4"
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${guide.color}`}>
                         {guide.icon}
                      </div>
                      <div>
                          <h4 className="font-black text-gray-900 tracking-tight leading-none mb-1 uppercase">{guide.title}</h4>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{guide.category}</p>
                      </div>
                      <ChevronRight size={18} className="ml-auto text-gray-200 group-hover:text-red-300 transition-colors" />
                    </motion.div>
                  </button>
                }
              />
              <DialogContent className="max-w-md rounded-[32px] border-none shadow-2xl p-0 overflow-hidden">
                <div className={`p-8 text-white ${guide.color.replace('bg-', 'bg-').replace('text-', 'text-white')}`}>
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        {guide.icon}
                    </div>
                    <h3 className="text-3xl font-black uppercase tracking-tighter leading-none mb-1">{guide.title}</h3>
                    <p className="text-white/60 font-bold uppercase tracking-widest text-xs">{guide.category}</p>
                </div>
                <div className="p-8">
                    <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-4">Step-by-Step Procedure</h4>
                    <div className="space-y-4">
                        {guide.steps.map((step, i) => (
                            <div key={i} className="flex gap-4">
                                <div className="w-6 h-6 rounded-lg bg-gray-100 text-gray-500 flex items-center justify-center text-[10px] font-black flex-shrink-0">
                                    {i + 1}
                                </div>
                                <p className="text-sm font-medium text-gray-700 leading-relaxed">{step}</p>
                            </div>
                        ))}
                    </div>
                    <Button className="w-full mt-8 h-14 rounded-2xl bg-gray-900 hover:bg-black text-white font-black uppercase tracking-widest">
                        I Understand
                    </Button>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
