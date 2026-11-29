import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data/content';
import {
  MapPin,
  Navigation,
  Car,
  Clock,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Route,
  Compass,
} from 'lucide-react';

interface DestinationItem {
  id: string;
  name: string;
  area: string;
  distanceKm: number;
  durationDriving: string;
  durationBiking: string;
  type: string;
  note: string;
}

// Key nearby hubs & landmarks around Niwaru Road & Jaipur
const POPULAR_DESTINATIONS: DestinationItem[] = [
  {
    id: 'dest-1',
    name: 'Jhotwara Bus Stand / Overbridge',
    area: 'Jhotwara, Jaipur',
    distanceKm: 4.8,
    durationDriving: '12-15 mins',
    durationBiking: '15-18 mins',
    type: 'Key Local Hub',
    note: 'Major intersection & daily pickup connection point',
  },
  {
    id: 'dest-2',
    name: 'Nangal Jaisa Bhora Chouraha',
    area: 'Niwaru Road, Jaipur',
    distanceKm: 0.8,
    durationDriving: '3 mins',
    durationBiking: '4 mins',
    type: 'Immediate Landmark',
    note: 'Walking/driving distance to academy center',
  },
  {
    id: 'dest-3',
    name: 'Kalwar Road / Hathoj Crossing',
    area: 'Kalwar Road, Jaipur',
    distanceKm: 5.5,
    durationDriving: '14-16 mins',
    durationBiking: '18-20 mins',
    type: 'West Jaipur Connection',
    note: 'Direct colony & highway route practice',
  },
  {
    id: 'dest-4',
    name: 'Vidhyadhar Nagar Sector 2',
    area: 'Central-North Jaipur',
    distanceKm: 8.2,
    durationDriving: '20-25 mins',
    durationBiking: '25-30 mins',
    type: 'RTO & Suburban Hub',
    note: 'Multi-lane traffic & signal navigation training',
  },
  {
    id: 'dest-5',
    name: 'Jaipur Railway Station',
    area: 'Station Road, Jaipur',
    distanceKm: 12.0,
    durationDriving: '30-35 mins',
    durationBiking: '35-40 mins',
    type: 'City Center Hub',
    note: 'Heavy traffic & roundabout driving reference',
  },
  {
    id: 'dest-6',
    name: 'Govindpura & Baori Bus Stop',
    area: 'Niwaru Bypass, Jaipur',
    distanceKm: 2.4,
    durationDriving: '6-8 mins',
    durationBiking: '8-10 mins',
    type: 'Neighborhood Hub',
    note: 'Daily practice and pickup zone',
  },
];

export const CommutesDestinations: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('dest-1');
  const [travelMode, setTravelMode] = useState<'DRIVING' | 'BICYCLING'>('DRIVING');
  const [customDestination, setCustomDestination] = useState<string>('');

  const selectedDest =
    POPULAR_DESTINATIONS.find((d) => d.id === selectedId) || POPULAR_DESTINATIONS[0];

  const getDirectMapsUrl = (destName: string) => {
    const origin = encodeURIComponent(
      'P-19, Durga Vihar B, Nangal Jaisa Bhora Niwaru Road Jaipur Rajasthan'
    );
    const destination = encodeURIComponent(`${destName}, Jaipur, Rajasthan`);
    const mode = travelMode === 'BICYCLING' ? 'bicycling' : 'driving';
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=${mode}`;
  };

  const handleCustomSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customDestination.trim()) return;
    const url = getDirectMapsUrl(customDestination);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="mt-8 bg-neutral-900 text-white rounded-3xl p-6 sm:p-8 border border-neutral-800 shadow-xl overflow-hidden relative">
      {/* Subtle background glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-xs font-bold uppercase tracking-wider mb-2 border border-red-500/30">
            <Route className="w-3.5 h-3.5 text-red-400" />
            <span>Commutes & Travel Times</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black font-['Outfit'] text-white">
            Estimate Travel Time to Satish Shree Ambey Motor Driving
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xl">
            Origin: <strong className="text-neutral-200">P-19, Durga Vihar B, Niwaru Road, Jaipur</strong>. Check approximate commute time and get instant turn-by-turn driving directions.
          </p>
        </div>

        {/* Travel Mode Toggle */}
        <div className="inline-flex p-1 bg-neutral-800 rounded-xl border border-neutral-700 self-start md:self-auto">
          <button
            onClick={() => setTravelMode('DRIVING')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              travelMode === 'DRIVING'
                ? 'bg-red-600 text-white shadow-xs'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Car className="w-3.5 h-3.5" />
            <span>Driving</span>
          </button>
          <button
            onClick={() => setTravelMode('BICYCLING')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              travelMode === 'BICYCLING'
                ? 'bg-red-600 text-white shadow-xs'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Two-Wheeler</span>
          </button>
        </div>
      </div>

      {/* Horizontal Destinations Carousel */}
      <div className="mt-6">
        <div className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3 flex items-center justify-between">
          <span>Popular Commute Starting Points</span>
          <span className="text-[11px] text-neutral-500 font-normal">Select a location to inspect</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {POPULAR_DESTINATIONS.map((dest) => {
            const isSelected = selectedId === dest.id;
            return (
              <button
                key={dest.id}
                onClick={() => setSelectedId(dest.id)}
                className={`text-left p-3.5 rounded-2xl border transition-all duration-200 relative ${
                  isSelected
                    ? 'bg-red-600/15 border-red-500 text-white shadow-md'
                    : 'bg-neutral-800/70 border-neutral-700/80 text-neutral-300 hover:bg-neutral-800 hover:border-neutral-600'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-red-400">
                    {dest.type}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-400 bg-neutral-900/80 px-2 py-0.5 rounded-md">
                    <Navigation className="w-3 h-3 text-red-400" />
                    ~{dest.distanceKm} km
                  </span>
                </div>

                <div className="text-sm font-bold text-white line-clamp-1">{dest.name}</div>
                <div className="text-xs text-neutral-400 line-clamp-1 mt-0.5">{dest.area}</div>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                  <div className="flex items-center gap-1 text-white font-black">
                    <Clock className="w-3.5 h-3.5 text-red-400" />
                    <span>
                      {travelMode === 'DRIVING' ? dest.durationDriving : dest.durationBiking}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-red-400 flex items-center gap-0.5">
                    Select <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Destination Action Bar */}
      <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-neutral-800/90 border border-neutral-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs text-neutral-400">
            Route from <strong className="text-white">{selectedDest.name}</strong> to{' '}
            <strong className="text-red-400">Satish Shree Ambey Motor Driving</strong>:
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-neutral-200">
            <span>
              Distance: <strong className="text-white font-bold">~{selectedDest.distanceKm} km</strong>
            </span>
            <span>•</span>
            <span>
              Estimated {travelMode === 'DRIVING' ? 'Driving' : 'Two-Wheeler'} Time:{' '}
              <strong className="text-red-400 font-bold">
                {travelMode === 'DRIVING'
                  ? selectedDest.durationDriving
                  : selectedDest.durationBiking}
              </strong>
            </span>
          </div>
          <p className="text-xs text-neutral-400">{selectedDest.note}</p>
        </div>

        <a
          href={getDirectMapsUrl(selectedDest.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm shadow-md transition-colors flex-shrink-0"
        >
          <Navigation className="w-4 h-4" />
          <span>Open Live Directions in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
        </a>
      </div>

      {/* Custom Place Commute Input */}
      <form
        onSubmit={handleCustomSearch}
        className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3"
      >
        <div className="relative w-full flex-grow">
          <MapPin className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={customDestination}
            onChange={(e) => setCustomDestination(e.target.value)}
            placeholder="Check commute from your colony or area (e.g. Hathoj, Vaishali Nagar, Murlipura)"
            className="w-full bg-neutral-800 text-white placeholder-neutral-500 text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-xl border border-neutral-700 focus:outline-none focus:border-red-500"
          />
        </div>
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 border border-neutral-600 text-xs sm:text-sm font-bold text-white transition-colors flex-shrink-0"
        >
          <span>Calculate Route</span>
          <ArrowRight className="w-3.5 h-3.5 text-red-400" />
        </button>
      </form>
    </div>
  );
};
