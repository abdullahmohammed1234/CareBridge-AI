import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  MapPin, 
  Search, 
  Filter, 
  Navigation,
  Globe,
  Plus,
  WifiOff,
  History,
  Accessibility,
  Users,
  Baby,
  Brain,
  ShieldCheck
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { motion, AnimatePresence } from 'motion/react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, Clinic } from '@/src/lib/db';
import ClinicMap from '@/src/components/clinic/ClinicMap';
import ClinicCard from '@/src/components/clinic/ClinicCard';
import { toast } from 'sonner';
import { useConnectivity } from '@/src/hooks/use-connectivity';

const MOCK_CLINICS: Clinic[] = [
  {
    id: '1',
    name: 'Metropolitan General Hospital',
    type: 'hospital',
    distance: '1.2 km',
    status: 'open',
    languages: ['English', 'Spanish', 'Hindi'],
    affordability: 2,
    lat: 40.7128,
    lng: -74.0060
  },
  {
    id: '2',
    name: 'St. Jude Children\'s Clinic',
    type: 'clinic',
    distance: '2.5 km',
    status: 'open',
    languages: ['English', 'Arabic'],
    affordability: 1,
    lat: 40.7328,
    lng: -73.9960
  },
  {
    id: '3',
    name: 'MediCare 24/7 Pharmacy',
    type: 'pharmacy',
    distance: '0.5 km',
    status: 'open',
    languages: ['English', 'French'],
    affordability: 1,
    lat: 40.7028,
    lng: -74.0160
  },
  {
    id: '4',
    name: 'Emergency Response Center',
    type: 'ER',
    distance: '3.8 km',
    status: 'open',
    languages: ['English', 'Hindi'],
    affordability: 1,
    lat: 40.7228,
    lng: -73.9860
  }
];

export default function ClinicFinder() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | undefined>();
  const { isOnline } = useConnectivity();

  const savedClinics = useLiveQuery(() => db.savedClinics.toArray()) || [];

  useEffect(() => {
    // Attempt geolocation
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => toast.error('Location access denied. Using default city center.')
      );
    }
  }, []);

  const filteredClinics = (!isOnline ? savedClinics : MOCK_CLINICS).filter(c => {
    const matchesType = filter === 'All' || c.type.toLowerCase() === filter.toLowerCase();
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-65px)] overflow-hidden bg-white">
      {/* Sidebar */}
      <aside className="w-full lg:w-[450px] bg-white border-r border-gray-100 flex flex-col z-20 shadow-xl lg:shadow-none">
        <div className="p-6 space-y-6">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase">{t('clinics')}</h2>
              <p className="text-sm text-gray-500 font-medium">Verified healthcare accessibility.</p>
            </div>
            {!isOnline && (
              <Badge className="bg-amber-100 text-amber-700 border-amber-200 flex gap-2 py-1.5 px-3">
                <WifiOff size={14} /> Offline Mode
              </Badge>
            )}
          </div>

          <div className="flex gap-2">
            <div className="relative group flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-teal-600 transition-colors" size={18} />
              <Input 
                placeholder="Search facilities..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 h-14 rounded-2xl border-gray-200 bg-gray-50/50 focus:bg-white transition-all shadow-sm focus:ring-teal-500/20"
              />
            </div>
            <Button variant="outline" className="h-14 w-14 rounded-2xl border-gray-200">
                <Filter size={20} />
            </Button>
          </div>

          <Tabs defaultValue="All" onValueChange={setFilter} className="w-full">
            <TabsList className="w-full bg-gray-100/50 p-1 rounded-2xl h-auto flex flex-wrap">
              {['All', 'Hospital', 'Clinic', 'Pharmacy', 'ER'].map(tab => (
                <TabsTrigger key={tab} value={tab} className="flex-1 rounded-xl text-[10px] font-black uppercase py-3 data-[state=active]:bg-white data-[state=active]:text-teal-600 data-[state=active]:shadow-sm">
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* Quick Filters */}
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex gap-2 pb-2">
              <Badge variant="outline" className="flex gap-1.5 py-1.5 px-3 rounded-full cursor-pointer hover:bg-teal-50 border-gray-200 text-gray-600 font-bold text-[10px] uppercase">
                <Accessibility size={12} /> Wheelchair Access
              </Badge>
              <Badge variant="outline" className="flex gap-1.5 py-1.5 px-3 rounded-full cursor-pointer hover:bg-teal-50 border-gray-200 text-gray-600 font-bold text-[10px] uppercase">
                <Users size={12} /> NGO-Supported
              </Badge>
              <Badge variant="outline" className="flex gap-1.5 py-1.5 px-3 rounded-full cursor-pointer hover:bg-teal-50 border-gray-200 text-gray-600 font-bold text-[10px] uppercase">
                <Baby size={12} /> Pediatric
              </Badge>
              <Badge variant="outline" className="flex gap-1.5 py-1.5 px-3 rounded-full cursor-pointer hover:bg-teal-50 border-gray-200 text-gray-600 font-bold text-[10px] uppercase">
                <Brain size={12} /> Mental Health
              </Badge>
            </div>
          </ScrollArea>
        </div>

        <Tabs defaultValue="nearby" className="flex-1 flex flex-col">
          <div className="px-6 border-b border-gray-100">
            <TabsList className="bg-transparent h-12 gap-6 p-0">
               <TabsTrigger value="nearby" className="bg-transparent border-b-2 border-transparent data-[state=active]:border-teal-600 rounded-none h-full px-0 font-bold text-xs uppercase tracking-widest text-gray-400 data-[state=active]:text-teal-600">
                  <Navigation size={14} className="mr-2" /> Nearby
               </TabsTrigger>
               <TabsTrigger value="saved" className="bg-transparent border-b-2 border-transparent data-[state=active]:border-teal-600 rounded-none h-full px-0 font-bold text-xs uppercase tracking-widest text-gray-400 data-[state=active]:text-teal-600">
                  <History size={14} className="mr-2" /> Saved
               </TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-6 space-y-4 pb-20">
              <TabsContent value="nearby" className="mt-0 space-y-4">
                <AnimatePresence mode="popLayout">
                  {filteredClinics.map((clinic) => (
                    <ClinicCard 
                      key={clinic.id} 
                      clinic={clinic} 
                      isSelected={selectedId === clinic.id}
                      onSelect={setSelectedId}
                      isSaved={savedClinics.some(s => s.id === clinic.id)}
                    />
                  ))}
                </AnimatePresence>
              </TabsContent>
              <TabsContent value="saved" className="mt-0 space-y-4">
                 {savedClinics.length === 0 ? (
                    <div className="py-12 text-center">
                        <History size={40} className="mx-auto text-gray-200 mb-4" />
                        <p className="text-gray-400 font-medium lowercase tracking-tight">No saved facilities yet.</p>
                    </div>
                 ) : (
                    savedClinics.map((clinic) => (
                      <ClinicCard 
                        key={clinic.id} 
                        clinic={clinic as Clinic} 
                        isSelected={selectedId === clinic.id}
                        onSelect={setSelectedId}
                        isSaved={true}
                      />
                    ))
                 )}
              </TabsContent>

              {filteredClinics.length === 0 && (
                <div className="py-20 text-center">
                  <MapPin size={40} className="mx-auto text-gray-200 mb-4" />
                  <p className="text-gray-400 font-medium tracking-tight">No results found.</p>
                  <Button variant="link" className="text-teal-600 font-bold uppercase text-[10px] mt-2">Clear all filters</Button>
                </div>
              )}
            </div>
          </ScrollArea>
        </Tabs>
      </aside>

      {/* Map View */}
      <div className="flex-1 relative z-10">
        <ClinicMap 
            clinics={filteredClinics} 
            selectedClinicId={selectedId}
            onClinicSelect={setSelectedId}
            userLocation={userLocation}
        />

        {/* Location Info Overlay */}
        <div className="absolute top-6 left-6 right-6 lg:left-6 lg:right-auto pointer-events-none">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white/80 backdrop-blur-md px-6 py-4 rounded-[28px] border border-white shadow-2xl flex items-center gap-4 pointer-events-auto"
          >
            <div className="w-12 h-12 bg-teal-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-teal-200">
              <ShieldCheck size={24} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-black text-teal-600 tracking-[0.2em] leading-none mb-1">CAREBRIDGE ACCESS</p>
              <h4 className="text-md font-black text-gray-900 leading-none uppercase">{userLocation ? 'Location Active' : 'Searching Location...'}</h4>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

