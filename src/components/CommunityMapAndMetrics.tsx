import React, { useState } from 'react';
import { 
  Users, 
  Globe, 
  Sparkles, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Youtube, 
  MapPin, 
  Heart,
  ExternalLink,
  ShieldCheck,
  Zap,
  Layers
} from 'lucide-react';
import { MAP_PINS } from '../data/mockData';
import { MapPin as MapPinType, SetupItem } from '../types';

interface CommunityMapAndMetricsProps {
  onSelectSetup: (setup: Partial<SetupItem>) => void;
}

export const CommunityMapAndMetrics: React.FC<CommunityMapAndMetricsProps> = ({
  onSelectSetup,
}) => {
  const [hoveredPin, setHoveredPin] = useState<MapPinType | null>(null);
  const [activeTabCity, setActiveTabCity] = useState<string>('Tokyo');

  return (
    <section id="community-map" className="py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        
        {/* Card 1: Join the Movement (Graphite themed card) */}
        <div className="lg:col-span-4 bg-[#25282B] text-[#F6F4EF] rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden border border-[#C8CBCB]/30 shadow-md">
          {/* Subtle contour wave lines in background */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <svg className="w-full h-full" viewBox="0 0 300 200" fill="none" preserveAspectRatio="none">
              <path d="M-20,120 C60,40 160,180 320,60" stroke="#C8CBCB" strokeWidth="1.5" />
              <path d="M-20,160 C80,80 180,200 320,100" stroke="#E6DDCE" strokeWidth="1" strokeDasharray="3 3" />
            </svg>
          </div>

          <div className="relative z-10 space-y-4">
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#E6DDCE] uppercase font-display">
              JOIN THE MOVEMENT
            </span>

            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-[#F6F4EF] leading-snug">
                #ShowUsWhereYouUnfold <br />
                <span className="text-[#E6DDCE]">#GoUnfold</span>
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-[#C8CBCB] leading-relaxed pt-1">
              Tag ANYKING and use our hashtags for a chance to be featured across our channels.
            </p>
          </div>

          {/* Social Icons row */}
          <div className="relative z-10 pt-6 mt-4 border-t border-[#C8CBCB]/20 flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E6DDCE]/20 text-[#F6F4EF] flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E6DDCE]/20 text-[#F6F4EF] flex items-center justify-center transition-colors"
              aria-label="X / Twitter"
            >
              {/* X / Twitter custom vector */}
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E6DDCE]/20 text-[#F6F4EF] flex items-center justify-center transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E6DDCE]/20 text-[#F6F4EF] flex items-center justify-center transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Card 2: A Community Around the World (Interactive Dotted World Map) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-[#C8CBCB]/70 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base sm:text-lg font-bold text-[#25282B] font-display">
              A Community Around the World
            </h3>
            <span className="text-[11px] font-medium text-[#5E6265]">Live Global Map</span>
          </div>

          {/* Interactive World Map SVG with Dotted Matrix Background */}
          <div className="relative w-full h-[200px] sm:h-[220px] my-auto flex items-center justify-center">
            
            {/* World Map Dotted Pattern Vector */}
            <svg
              className="w-full h-full text-[#C8CBCB]/70"
              viewBox="0 0 800 450"
              fill="currentColor"
            >
              {/* North America Dotted representation */}
              <g opacity="0.75">
                <circle cx="150" cy="120" r="14" />
                <circle cx="180" cy="110" r="16" />
                <circle cx="210" cy="115" r="18" />
                <circle cx="190" cy="145" r="22" />
                <circle cx="230" cy="150" r="20" />
                <circle cx="160" cy="170" r="18" />
                <circle cx="200" cy="180" r="19" />
                <circle cx="240" cy="190" r="15" />
                <circle cx="180" cy="220" r="14" />
                <circle cx="210" cy="235" r="12" />
              </g>

              {/* South America */}
              <g opacity="0.7">
                <circle cx="270" cy="290" r="15" />
                <circle cx="290" cy="320" r="18" />
                <circle cx="280" cy="360" r="16" />
                <circle cx="270" cy="390" r="12" />
              </g>

              {/* Europe */}
              <g opacity="0.8">
                <circle cx="420" cy="130" r="15" />
                <circle cx="445" cy="120" r="14" />
                <circle cx="435" cy="155" r="18" />
                <circle cx="460" cy="145" r="16" />
                <circle cx="450" cy="180" r="14" />
              </g>

              {/* Africa */}
              <g opacity="0.65">
                <circle cx="440" cy="230" r="18" />
                <circle cx="470" cy="240" r="20" />
                <circle cx="460" cy="280" r="22" />
                <circle cx="490" cy="290" r="18" />
                <circle cx="475" cy="330" r="16" />
              </g>

              {/* Asia */}
              <g opacity="0.8">
                <circle cx="530" cy="130" r="20" />
                <circle cx="570" cy="120" r="22" />
                <circle cx="615" cy="115" r="24" />
                <circle cx="560" cy="170" r="22" />
                <circle cx="600" cy="165" r="24" />
                <circle cx="645" cy="160" r="20" />
                <circle cx="580" cy="220" r="18" />
                <circle cx="620" cy="230" r="20" />
                <circle cx="685" cy="175" r="16" />
              </g>

              {/* Australia */}
              <g opacity="0.75">
                <circle cx="690" cy="330" r="18" />
                <circle cx="720" cy="345" r="16" />
                <circle cx="700" cy="375" r="14" />
              </g>
            </svg>

            {/* Interactive Avatar Pins across the globe */}
            {MAP_PINS.map((pin) => (
              <div
                key={pin.id}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20"
                onMouseEnter={() => setHoveredPin(pin)}
                onMouseLeave={() => setHoveredPin(null)}
                onClick={() => {
                  onSelectSetup({
                    title: pin.setupTitle,
                    tag: pin.city,
                    location: `${pin.city}, ${pin.country}`,
                    author: pin.author,
                    authorHandle: pin.authorHandle,
                    imageUrl: pin.thumbnailUrl,
                    likes: pin.likes,
                  });
                }}
              >
                {/* Pulsing ring indicator */}
                <span className="absolute -inset-1 rounded-full bg-[#25282B]/20 animate-ping pointer-events-none" />

                {/* Avatar bubble with border */}
                <div className="relative w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-white shadow-md bg-[#25282B] overflow-hidden transition-transform duration-200 group-hover:scale-125 group-hover:ring-2 group-hover:ring-[#25282B]">
                  <img
                    src={pin.authorAvatar}
                    alt={pin.author}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Mini Pin dot */}
                <div className="w-1.5 h-1.5 bg-[#25282B] rounded-full mx-auto -mt-0.5 shadow-xs" />
              </div>
            ))}

            {/* Hover Tooltip Popover */}
            {hoveredPin && (
              <div
                style={{
                  left: `${Math.min(Math.max(hoveredPin.x, 22), 78)}%`,
                  top: `${Math.max(hoveredPin.y - 12, 10)}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-full z-40 w-52 bg-[#F6F4EF] rounded-xl p-2.5 shadow-xl border border-[#C8CBCB] pointer-events-none animate-in fade-in zoom-in-95 duration-150"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <img
                    src={hoveredPin.authorAvatar}
                    alt={hoveredPin.author}
                    className="w-5 h-5 rounded-full object-cover border border-[#C8CBCB]"
                  />
                  <div className="leading-none">
                    <span className="text-[11px] font-semibold text-[#25282B] block">
                      {hoveredPin.authorHandle}
                    </span>
                    <span className="text-[9px] text-[#5E6265]">
                      {hoveredPin.city}, {hoveredPin.country}
                    </span>
                  </div>
                </div>
                <div className="w-full h-16 rounded-md overflow-hidden bg-white mb-1 border border-[#C8CBCB]/40">
                  <img
                    src={hoveredPin.thumbnailUrl}
                    alt={hoveredPin.setupTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-[#5E6265] font-medium">
                  <span className="truncate max-w-[130px] text-[#25282B] font-medium">{hoveredPin.setupTitle}</span>
                  <span className="flex items-center gap-0.5 text-[#25282B] font-semibold">
                    <Heart className="w-2.5 h-2.5 fill-[#25282B]" />
                    {hoveredPin.likes}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="text-[11px] text-[#5E6265] text-center">
            Click any pin to inspect setup specs & stories
          </div>
        </div>

        {/* Card 3: Metrics Column (Setups shared, Countries, Community) */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-6 border border-[#C8CBCB]/70 shadow-2xs flex flex-col justify-around space-y-5">
          
          {/* Metric 1 */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-[#C8CBCB]/70 bg-[#F6F4EF] flex items-center justify-center text-[#25282B] shrink-0">
              <Users className="w-5 h-5 stroke-[1.75]" />
            </div>
            <div>
              <div className="text-2xl font-bold text-[#25282B] font-display leading-tight">
                2,500+
              </div>
              <div className="text-xs text-[#5E6265] font-medium">
                Setups shared
              </div>
            </div>
          </div>

          <div className="h-px bg-[#C8CBCB]/40" />

          {/* Metric 2 */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-[#C8CBCB]/70 bg-[#F6F4EF] flex items-center justify-center text-[#25282B] shrink-0">
              <Globe className="w-5 h-5 stroke-[1.75]" />
            </div>
            <div>
              <div className="text-2xl font-bold text-[#25282B] font-display leading-tight">
                78+
              </div>
              <div className="text-xs text-[#5E6265] font-medium">
                Countries
              </div>
            </div>
          </div>

          <div className="h-px bg-[#C8CBCB]/40" />

          {/* Metric 3 */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-[#C8CBCB]/70 bg-[#F6F4EF] flex items-center justify-center text-[#25282B] shrink-0">
              <Sparkles className="w-5 h-5 stroke-[1.75]" />
            </div>
            <div>
              <div className="text-2xl font-bold text-[#25282B] font-display leading-tight">
                1 Community
              </div>
              <div className="text-xs text-[#5E6265] font-medium">
                United by productivity
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
