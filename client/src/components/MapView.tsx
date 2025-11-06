import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export interface Institute {
  id: string;
  short: string;
  name: string;
  type: 'IIT' | 'NIT';
  lat: number;
  lon: number;
  nirf: number;
  cse_open: number;
  cse_close: number;
  location: string;
}

interface MapViewProps {
  institutes: Institute[];
  onInstituteClick: (institute: Institute) => void;
  isDarkMode: boolean;
  filters: {
    type: 'all' | 'IIT' | 'NIT';
    cutoffRange: [number, number];
  };
  searchQuery?: string;
}

export default function MapView({ institutes, onInstituteClick, isDarkMode, filters, searchQuery }: MapViewProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [22.5, 79.0],
      zoom: 5,
      zoomControl: false,
    });

    L.control.zoom({ position: 'bottomleft' }).addTo(map);

    const tileUrl = isDarkMode
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

    L.tileLayer(tileUrl, {
      attribution: '',
      maxZoom: 18,
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    const tileUrl = isDarkMode
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

    mapRef.current.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        mapRef.current!.removeLayer(layer);
      }
    });

    L.tileLayer(tileUrl, {
      attribution: '',
      maxZoom: 18,
    }).addTo(mapRef.current);
  }, [isDarkMode]);

  useEffect(() => {
    if (!mapRef.current) return;

    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    const filteredInstitutes = institutes.filter(inst => {
      const typeMatch = filters.type === 'all' || inst.type === filters.type;
      const cutoffMatch = inst.cse_close >= filters.cutoffRange[0] && inst.cse_close <= filters.cutoffRange[1];
      const searchMatch = !searchQuery || 
        inst.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inst.short.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inst.location.toLowerCase().includes(searchQuery.toLowerCase());
      
      return typeMatch && cutoffMatch && searchMatch;
    });

    filteredInstitutes.forEach(institute => {
      const isIIT = institute.type === 'IIT';
      const markerColor = isIIT ? '#3b82f6' : '#10b981';
      
      const icon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div class="relative group cursor-pointer">
            <div class="flex items-center justify-center w-10 h-10 rounded-full transition-transform duration-300 hover:scale-125" 
                 style="background-color: ${markerColor}; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
              <span class="text-white text-xs font-semibold">${institute.short.slice(0, 4)}</span>
            </div>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });

      const marker = L.marker([institute.lat, institute.lon], { icon })
        .addTo(mapRef.current!)
        .on('click', () => onInstituteClick(institute));

      markersRef.current.push(marker);
    });
  }, [institutes, filters, searchQuery, onInstituteClick]);

  return (
    <div 
      ref={mapContainerRef} 
      className="w-full h-full"
      data-testid="map-container"
    />
  );
}
