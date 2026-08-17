import React from 'react';
import { ArrowRight, Sparkles, MapPin, ExternalLink, Laptop, ShieldCheck } from 'lucide-react';
import { SetupItem } from '../types';

interface HeroSectionProps {
  onOpenShareModal: () => void;
  onExploreClick: () => void;
  onSelectSetup: (setup: Partial<SetupItem>) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenShareModal,
  onExploreClick,
  onSelectSetup,
}) => {
  const bentoItems = [
    {
      id: 'hero-cafe',
      label: 'Café',
      title: 'Daikanyama Matcha Café',
      location: 'Tokyo, Japan',
      author: '@minimal.miles',
      imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
      description: 'Triple-screen workflow powered by single USB-C cable while enjoying morning pour-over.',
      className: 'col-span-12 sm:col-span-5 h-[220px] md:h-[240px]',
    },
    {
      id: 'hero-airport',
      label: 'Airport',
      title: 'JFK Terminal 4 Flight Deck',
      location: 'New York, USA',
      author: '@global.workflows',
      imageUrl: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=1200&q=85',
      description: 'Unfolded on the departure lounge table overlooking the runway for an effortless 3-hour flight delay sprint.',
      className: 'col-span-12 sm:col-span-7 h-[220px] md:h-[240px]',
    },
    {
      id: 'hero-hotel',
      label: 'Hotel',
      title: 'Bangkok Suite Workspace',
      location: 'Bangkok, Thailand',
      author: '@miles.and.work',
      imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      description: 'Instant multi-display command center on a standard hotel nightstand desk.',
      className: 'col-span-12 sm:col-span-4 h-[180px] md:h-[200px]',
    },
    {
      id: 'hero-train',
      label: 'Train',
      title: 'Swiss Alpine Express',
      location: 'Zurich, Switzerland',
      author: '@journey.productive',
      imageUrl: 'https://images.unsplash.com/photo-1532105956626-9569c03602f6?auto=format&fit=crop&w=800&q=80',
      description: 'Stable magnetic hinges securely perched on the train tray table at 160 km/h.',
      className: 'col-span-12 sm:col-span-4 h-[180px] md:h-[200px]',
    },
    {
      id: 'hero-coworking',
      label: 'Co-working',
      title: 'Berlin Creative Hub',
      location: 'Berlin, Germany',
      author: '@work.anywhere',
      imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
      description: 'Instant 300% workspace expansion in bustling open collaborative halls.',
      className: 'col-span-12 sm:col-span-4 h-[180px] md:h-[200px]',
    },
  ];

  return (
    <section className="relative overflow-hidden pt-6 pb-16 md:pt-10 md:pb-20 border-b border-[#C8CBCB]/60">
      {/* Decorative subtle topographical vector contour background */}
      <div className="absolute inset-0 pointer-events-none opacity-40 z-0 overflow-hidden">
        <svg
          className="absolute -top-24 -left-24 w-[1100px] h-[700px] text-[#C8CBCB] stroke-current fill-none"
          viewBox="0 0 1100 700"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M-100,100 C200,80 350,250 650,150 C950,50 1100,300 1200,200" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M-100,220 C250,190 400,380 750,260 C1050,150 1150,420 1250,320" strokeWidth="1" />
          <path d="M-100,340 C300,300 450,500 850,380 C1100,270 1200,530 1300,440" strokeWidth="1" strokeDasharray="2 4" />
          <path d="M-100,460 C350,420 500,620 950,490 C1150,390 1250,650 1350,560" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            
            {/* Sub-kicker */}
            <div className="inline-flex items-center gap-2">
              <span className="text-[11px] sm:text-[12px] font-bold tracking-[0.18em] text-[#25282B] uppercase font-display bg-[#E6DDCE] border border-[#C8CBCB] px-3 py-1 rounded-full shadow-2xs">
                ANYKING COMMUNITY
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#25282B] tracking-tight leading-[1.08] font-display">
              Show us <br />
              <span className="text-[#25282B]">where you unfold.</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#5E6265] font-normal leading-relaxed max-w-md">
              From cafés to airports, hotels to co-working corners — share your ANYKING setup in motion.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                id="hero-share-setup-btn"
                onClick={onOpenShareModal}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#25282B] hover:bg-[#1A1C1E] text-[#F6F4EF] text-sm font-semibold rounded-lg shadow-sm hover:shadow-md hover:ring-2 hover:ring-[#E6DDCE]/50 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>Share Your Setup</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-explore-community-btn"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white/90 hover:bg-[#E6DDCE]/30 border border-[#C8CBCB] hover:border-[#25282B] text-[#25282B] text-sm font-semibold rounded-lg shadow-2xs hover:shadow-xs transition-all cursor-pointer"
              >
                Explore the Community
              </button>
            </div>

            {/* Tagline Badge */}
            <div className="pt-3 flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5E6265]">
              <span className="text-[#25282B] bg-[#E6DDCE] w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">✦</span>
              <span>Real setups. Real places. Real productivity.</span>
            </div>
          </div>

          {/* Right Column: Bento Grid of Multi-Screen Setups */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-3 sm:gap-3.5">
              {bentoItems.map((item) => (
                <div
                  key={item.id}
                  id={`bento-card-${item.id}`}
                  onClick={() => onSelectSetup({
                    title: item.title,
                    tag: item.label,
                    location: item.location,
                    author: item.author,
                    authorHandle: item.author,
                    imageUrl: item.imageUrl,
                    story: item.description,
                    likes: 95,
                  })}
                  className={`group relative rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer bg-[#25282B] border border-[#C8CBCB]/40 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${item.className}`}
                >
                  {/* Photo with subtle zoom on hover */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="eager"
                  />

                  {/* Dark gradient overlay for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#25282B]/90 via-[#25282B]/30 to-transparent pointer-events-none transition-opacity group-hover:from-[#25282B]/95" />

                  {/* Top-Right Inspect Icon (appears on hover) */}
                  <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity bg-[#25282B]/80 backdrop-blur-md p-1.5 rounded-full text-[#F6F4EF] border border-[#C8CBCB]/30">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>

                  {/* Bottom-left Pill Label as seen in the photo */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                    <div className="bg-[#25282B]/80 backdrop-blur-md text-[#F6F4EF] text-xs font-medium px-3 py-1 rounded-md border border-[#C8CBCB]/30 shadow-sm flex items-center gap-1.5">
                      <span>{item.label}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
