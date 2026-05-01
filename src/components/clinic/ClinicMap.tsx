import { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { Clinic } from '@/src/lib/db';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation, Info, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { useConnectivity } from '@/src/hooks/use-connectivity';

interface ClinicMapProps {
  clinics: Clinic[];
  selectedClinicId?: string | null;
  onClinicSelect: (id: string) => void;
  userLocation?: { lat: number; lng: number };
}

export default function ClinicMap({ clinics, selectedClinicId, onClinicSelect, userLocation }: ClinicMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [error, setError] = useState<string | null>(null);
  const markersRef = useRef<{ [key: string]: any }>({});
  const { isOnline, isLowBandwidth } = useConnectivity();

  // Helper to get relative position for demo map
  const getDemoPosition = (clinic: Clinic) => {
    // Generate a pseudo-random but stable position based on index/id
    const hash = clinic.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return {
      top: `${20 + (hash % 60)}%`,
      left: `${20 + ((hash * 7) % 60)}%`
    };
  };

  if (!isOnline || !((import.meta as any).env.VITE_GOOGLE_MAPS_API_KEY)) {
    return (
      <div className="relative w-full h-full bg-slate-50 flex flex-col items-center justify-center p-8 text-center overflow-hidden">
        {/* Abstract Map Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#0d9488 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          {[...Array(5)].map((_, i) => (
            <div key={i} className="absolute border border-teal-200 rounded-full" style={{ 
              width: `${(i + 1) * 200}px`, 
              height: `${(i + 1) * 200}px`,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)'
            }} />
          ))}
        </div>

        <div className="z-10 max-w-md space-y-4">
          <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6 text-teal-600">
            <MapPin size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Interactive Demo Map</h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            {!isOnline 
              ? "You're currently offline. The map view is disabled, but you can still browse your saved clinics below."
              : "Google Maps API key not found. Showing a functional demonstration map using your verified clinic data."}
          </p>
          
          <div className="relative w-full aspect-video bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden mt-8">
            <div className="absolute inset-0 bg-slate-50/50" />
            {clinics.map((clinic) => {
              const pos = getDemoPosition(clinic);
              const isSelected = selectedClinicId === clinic.id;
              return (
                <button
                  key={clinic.id}
                  onClick={() => onClinicSelect?.(clinic.id)}
                  style={{ top: pos.top, left: pos.left }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${isSelected ? 'z-20 scale-125' : 'z-10 hover:scale-110'}`}
                >
                  <div className={`flex flex-col items-center gap-1`}>
                    <div className={`p-2 rounded-full shadow-lg ${isSelected ? 'bg-teal-600 text-white' : 'bg-white text-teal-600 border border-teal-100'}`}>
                      <MapPin size={isSelected ? 20 : 16} />
                    </div>
                    {isSelected && (
                      <div className="bg-white px-2 py-1 rounded-md text-[8px] font-black uppercase tracking-widest shadow-md border border-gray-100 whitespace-nowrap">
                        {clinic.name}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {isLowBandwidth && (
          <div className="absolute bottom-6 bg-amber-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center gap-2">
            <Zap size={12} className="fill-white" /> Low Bandwidth Optimized
          </div>
        )}
      </div>
    );
  }

  useEffect(() => {
    const apiKey = (import.meta as any).env.VITE_GOOGLE_MAPS_API_KEY;
    if (!apiKey) return;

    const loader = new Loader({
      apiKey,
      version: 'weekly',
      libraries: ['places']
    });

    (loader as any).load().then(() => {
      if (mapRef.current && !map) {
        const newMap = new (window as any).google.maps.Map(mapRef.current, {
          center: userLocation || { lat: 0, lng: 0 },
          zoom: userLocation ? 14 : 2,
          styles: [
            {
              "featureType": "all",
              "elementType": "labels.text.fill",
              "stylers": [{ "color": "#7c93a3" }, { "lightness": "-10" }]
            },
            {
              "featureType": "administrative.country",
              "elementType": "geometry",
              "stylers": [{ "visibility": "on" }]
            },
            {
              "featureType": "landscape",
              "elementType": "geometry",
              "stylers": [{ "color": "#f5f5f5" }]
            },
            {
              "featureType": "poi.medical",
              "elementType": "geometry",
              "stylers": [{ "color": "#fde8e8" }]
            },
            {
              "featureType": "water",
              "elementType": "geometry",
              "stylers": [{ "color": "#e9e9e9" }]
            }
          ],
          disableDefaultUI: true,
          zoomControl: true,
          clickableIcons: false
        });
        setMap(newMap);
      }
    }).catch(err => {
      console.error('Failed to load Google Maps', err);
      setError('Failed to load map services.');
    });
  }, []);

  useEffect(() => {
    if (!map) return;

    // Clear old markers
    Object.values(markersRef.current).forEach(m => m.setMap(null));
    markersRef.current = {};

    clinics.forEach(clinic => {
      const marker = new google.maps.Marker({
        position: { lat: clinic.lat, lng: clinic.lng },
        map,
        title: clinic.name,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          fillColor: selectedClinicId === clinic.id ? '#0d9488' : '#ef4444',
          fillOpacity: 1,
          strokeWeight: 2,
          strokeColor: '#ffffff',
          scale: 10
        }
      });

      marker.addListener('click', () => onClinicSelect(clinic.id!));
      markersRef.current[clinic.id!] = marker;
    });

    if (userLocation) {
      new google.maps.Marker({
        position: userLocation,
        map,
        title: 'You are here',
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          fillColor: '#3b82f6',
          fillOpacity: 1,
          strokeWeight: 2,
          strokeColor: '#ffffff',
          scale: 8
        }
      });
      map.setCenter(userLocation);
    }
  }, [map, clinics, userLocation, selectedClinicId]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full bg-gray-50 p-10 text-center gap-4">
        <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center">
            <Info size={32} />
        </div>
        <div className="space-y-1">
            <h3 className="text-xl font-bold text-gray-900 tracking-tight">Map Unavailable</h3>
            <p className="text-gray-500 max-w-sm mx-auto">{error}</p>
        </div>
        <Button variant="outline" className="rounded-full font-bold">
            Continue with List View Only
        </Button>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div ref={mapRef} className="w-full h-full" />
      
      {isLowBandwidth && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-10 bg-amber-500/90 backdrop-blur-sm text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
          Low Bandwidth: Map performance reduced
        </div>
      )}
      
      {/* Search this area button */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10">
        <Button className="bg-white/90 backdrop-blur-md text-teal-600 border border-teal-100 hover:bg-white rounded-full shadow-lg font-bold px-6">
            Search this area
        </Button>
      </div>

      {/* Map Controls */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <Button size="icon" variant="secondary" className="rounded-2xl shadow-xl bg-white text-gray-600 hover:bg-gray-50 border border-gray-100">
          <Navigation size={20} />
        </Button>
      </div>
    </div>
  );
}
