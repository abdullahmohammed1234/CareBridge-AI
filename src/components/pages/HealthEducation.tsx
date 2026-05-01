import { useTranslation } from 'react-i18next';
import { 
  BookOpen, 
  Droplets, 
  Baby, 
  Brain, 
  Apple, 
  ShieldAlert,
  ChevronRight,
  Download,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/src/lib/db';
import { toast } from 'sonner';
import { SimplifiedTextCard } from '@/src/components/ai/SimplifiedTextCard';
import { VoicePlaybackButton } from '@/src/components/ai/VoicePlaybackButton';

const topics = [
  { 
    title: 'Hydration & Nutrition', 
    icon: <Apple />, 
    color: 'bg-orange-50 text-orange-600 shadow-orange-100',
    description: 'Guidelines for healthy eating and drinking water.'
  },
  { 
    title: 'Maternal Care', 
    icon: <Baby />, 
    color: 'bg-pink-50 text-pink-600 shadow-pink-100',
    description: 'Pre and post-natal health instructions for mothers.'
  },
  { 
    title: 'Mental Health', 
    icon: <Brain />, 
    color: 'bg-purple-50 text-purple-600 shadow-purple-100',
    description: 'Coping mechanisms and psychological support.'
  },
  { 
    title: 'Disease Prevention', 
    icon: <ShieldAlert />, 
    color: 'bg-red-50 text-red-600 shadow-red-100',
    description: 'Learn how to stay safe from common infectious diseases.'
  },
  { 
    title: 'Clean Water', 
    icon: <Droplets />, 
    color: 'bg-blue-50 text-blue-600 shadow-blue-100',
    description: 'WASH (Water, Sanitation and Hygiene) practices.'
  },
];

export default function HealthEducation() {
  const { t } = useTranslation();
  const downloadedGuides = useLiveQuery(() => db.firstAidGuides.toArray()) || [];
  const isDownloaded = (id: string) => downloadedGuides.some(g => g.id === id);

  const handleDownload = async (guide: any) => {
    try {
      if (isDownloaded(guide.id)) {
        await db.firstAidGuides.delete(guide.id);
        toast.info('Removed from offline cache');
      } else {
        await db.firstAidGuides.put({
          id: guide.id,
          title: guide.title,
          category: guide.category || 'General',
          steps: guide.steps || ['Step 1...', 'Step 2...'],
        });
        toast.success(`'${guide.title}' downloaded for offline use`);
      }
    } catch (error) {
      toast.error('Failed to update offline cache');
    }
  };

  const featuredGuide = {
    id: 'community-first-aid',
    title: 'Community First Aid & Safety',
    category: 'Emergency'
  };

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-12 pb-20">
      <header className="flex flex-col md:flex-row items-end justify-between gap-6">
        <div className="space-y-4 max-w-xl">
          <Badge className="bg-teal-600/10 text-teal-700 border-none px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            Learning Resource
          </Badge>
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight leading-[0.9]">
            {t('education')} Hub
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Empowering communities with essential healthcare knowledge and offline-ready guides.
          </p>
        </div>
        <div className="w-full md:w-auto">
          <div className="relative group">
            <Input 
              placeholder="Search topics..." 
              className="pl-6 h-14 rounded-2xl border-gray-200 bg-white w-full md:w-[300px] shadow-sm focus:ring-teal-100"
            />
          </div>
        </div>
      </header>

      {/* Featured Resource */}
      <Card className="bg-gradient-to-r from-teal-900 to-teal-700 text-white rounded-[40px] overflow-hidden border-none shadow-2xl relative">
        <CardContent className="p-10 md:p-14 md:pr-20 flex flex-col md:flex-row items-center gap-10 relative z-10">
          <div className="space-y-6 flex-1">
             <div className="space-y-2">
                <p className="text-teal-300 font-bold uppercase tracking-tighter text-sm">Essential Guide</p>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-3xl md:text-5xl font-black leading-tight tracking-tighter">Community First Aid & Safety</h3>
                  <VoicePlaybackButton text="Community First Aid & Safety. A comprehensive manual designed for remote areas where professional help may be hours away." className="bg-white/20 text-white" />
                </div>
             </div>
             <p className="text-teal-100 text-lg leading-relaxed max-w-md">
               A comprehensive manual designed for remote areas where professional help may be hours away.
             </p>
             <div className="flex flex-wrap gap-4 pt-4">
                <Button className="rounded-full h-12 px-8 bg-white text-teal-800 hover:bg-teal-50 font-bold">Read Guide</Button>
                <Button 
                  onClick={() => handleDownload(featuredGuide)}
                  variant="outline" 
                  className={`rounded-full h-12 px-8 border-white/30 bg-white/10 text-white hover:bg-white/20 font-bold backdrop-blur-sm ${isDownloaded(featuredGuide.id) ? 'bg-white/30 text-teal-300' : ''}`}
                >
                  <Download className="mr-2 h-4 w-4" /> 
                  {isDownloaded(featuredGuide.id) ? 'Cached Offline' : 'Download Offline'}
                </Button>
             </div>
          </div>
          <div className="w-48 h-48 md:w-64 md:h-64 bg-white/10 backdrop-blur-2xl rounded-full flex items-center justify-center p-8 border border-white/20">
             <BookOpen className="w-full h-full text-teal-300 opacity-80" />
          </div>
        </CardContent>
        {/* Background Decorative Circles */}
        <div className="absolute top-[-20%] right-[-10%] w-[400px] h-[400px] bg-teal-500 rounded-full opacity-20 blur-3xl pointer-events-none" />
      </Card>

      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h4 className="text-2xl font-bold text-gray-900 tracking-tight">Focus Areas</h4>
          <Button variant="ghost" className="text-teal-600 font-bold hover:text-teal-700">See All Topics</Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -8 }}
              className="p-8 bg-white rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center mb-6 shadow-sm transition-transform group-hover:scale-110 ${topic.color}`}>
                {topic.icon}
              </div>
              <SimplifiedTextCard 
                title={topic.title}
                standardText={topic.description}
                simplifiedText={topic.description.replace('infections', 'spreading sickness').replace('mechanisms', 'ways').replace('Nutrition', 'Eating right')}
                className="border border-gray-100 shadow-none hover:shadow-sm"
              />
              <Button variant="ghost" className="p-0 text-teal-600 h-auto font-bold items-center gap-2 flex hover:bg-transparent mt-4">
                Learn More <ArrowRight size={18} />
              </Button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter / Notifications Card */}
      <div className="bg-gray-100/50 p-10 rounded-[40px] flex flex-col md:flex-row items-center justify-between gap-10 border border-gray-100">
         <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-900 tracking-tight">Stay Informed</h3>
            <p className="text-gray-500 font-medium">Receive important health alerts and seasonal guides via SMS or Email.</p>
         </div>
         <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Input placeholder="Enter your contact..." className="rounded-2xl h-12 bg-white border-none shadow-sm md:w-[300px]" />
            <Button className="rounded-2xl h-12 px-8 bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-100 font-bold">Subscribe</Button>
         </div>
      </div>
    </div>
  );
}
