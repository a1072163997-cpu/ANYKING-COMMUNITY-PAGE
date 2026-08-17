import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Heart, MapPin, Sparkles, Filter } from 'lucide-react';
import { SetupItem, SetupCategory } from '../types';

interface FeaturedUnfoldsProps {
  setups: SetupItem[];
  onToggleLike: (id: string) => void;
  onSelectSetup: (setup: SetupItem) => void;
  onOpenShareModal: () => void;
}

export const FeaturedUnfolds: React.FC<FeaturedUnfoldsProps> = ({
  setups,
  onToggleLike,
  onSelectSetup,
  onOpenShareModal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<SetupCategory>('All');
  const [showAllCards, setShowAllCards] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories: SetupCategory[] = ['All', 'Café', 'Airport', 'Hotel', 'Train', 'Co-working', 'Remote Desk', 'Outdoor'];

  const filteredSetups = setups.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory || item.tag.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="featured-unfolds" className="py-14 sm:py-18 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#25282B] font-display tracking-tight">
            Featured Unfolds
          </h2>
          <p className="text-xs sm:text-sm text-[#5E6265] mt-1">
            Real everyday workflows captured by the global ANYKING community.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            id="view-all-toggle-btn"
            onClick={() => setShowAllCards(!showAllCards)}
            className="text-sm font-semibold text-[#25282B] hover:text-black flex items-center gap-1 group transition-colors cursor-pointer"
          >
            <span>{showAllCards ? 'Show Carousel' : 'View all'}</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-4">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === category
                ? 'bg-[#25282B] text-white shadow-xs'
                : 'bg-white text-[#5E6265] hover:bg-[#E6DDCE]/40 hover:text-[#25282B] border border-[#C8CBCB]'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Cards Container */}
      <div className="relative group/carousel">
        {/* Navigation Arrow Right (as in photo) */}
        {!showAllCards && (
          <>
            <button
              id="carousel-prev-btn"
              onClick={() => handleScroll('left')}
              className="absolute -left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#F6F4EF] text-[#25282B] shadow-md border border-[#C8CBCB] flex items-center justify-center hover:bg-white hover:scale-105 transition-all opacity-0 group-hover/carousel:opacity-100 hidden sm:flex cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              id="carousel-next-btn"
              onClick={() => handleScroll('right')}
              className="absolute -right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#F6F4EF] text-[#25282B] shadow-md border border-[#C8CBCB] flex items-center justify-center hover:bg-white hover:scale-105 transition-all opacity-90 group-hover/carousel:opacity-100 hidden sm:flex cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Card Grid / Carousel */}
        <div
          ref={scrollContainerRef}
          className={
            showAllCards
              ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'
              : 'flex items-stretch gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-3 snap-x'
          }
        >
          {filteredSetups.map((setup) => (
            <div
              key={setup.id}
              id={`featured-card-${setup.id}`}
              className={`group/card relative bg-[#25282B] rounded-xl overflow-hidden border border-[#C8CBCB]/40 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 snap-start shrink-0 flex flex-col justify-end ${
                showAllCards ? 'w-full h-[270px]' : 'w-[280px] sm:w-[300px] h-[270px]'
              }`}
            >
              {/* Photo Background */}
              <div 
                className="absolute inset-0 cursor-pointer overflow-hidden"
                onClick={() => onSelectSetup(setup)}
              >
                <img
                  src={setup.imageUrl}
                  alt={setup.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover/card:scale-105"
                  loading="lazy"
                />
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#25282B]/90 via-[#25282B]/35 to-black/20 group-hover/card:from-[#25282B]/95 transition-colors" />
              </div>

              {/* Top Tag Badge */}
              <div className="absolute top-3 left-3 z-10 pointer-events-none">
                <span className="bg-[#25282B]/80 backdrop-blur-md text-[#F6F4EF] text-[11px] font-medium px-2.5 py-1 rounded-md border border-[#C8CBCB]/30 shadow-2xs">
                  {setup.tag}
                </span>
              </div>

              {/* Bottom Creator Bar matching screenshot */}
              <div className="relative z-10 p-3.5 pt-6 flex items-center justify-between">
                {/* Left: Avatar and Handles */}
                <div 
                  className="flex items-center gap-2.5 cursor-pointer"
                  onClick={() => onSelectSetup(setup)}
                >
                  <img
                    src={setup.authorAvatar}
                    alt={setup.author}
                    className="w-7 h-7 rounded-full object-cover border border-[#C8CBCB]/50 shrink-0"
                  />
                  <div className="flex flex-col text-left">
                    <span className="text-[#F6F4EF] text-xs font-semibold leading-tight hover:underline">
                      {setup.authorHandle}
                    </span>
                    <span className="text-[#C8CBCB] text-[10px] leading-tight flex items-center gap-0.5 mt-0.5">
                      {setup.location}
                    </span>
                  </div>
                </div>

                {/* Right: Like Button with counter */}
                <button
                  id={`like-btn-${setup.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleLike(setup.id);
                  }}
                  className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-md transition-all cursor-pointer border ${
                    setup.hasLiked
                      ? 'bg-[#E6DDCE] text-[#25282B] border-[#E6DDCE] font-semibold'
                      : 'bg-[#25282B]/75 hover:bg-[#25282B] text-[#F6F4EF] border-[#C8CBCB]/30'
                  }`}
                  aria-label="Like setup"
                >
                  <Heart
                    className={`w-3.5 h-3.5 transition-transform active:scale-125 ${
                      setup.hasLiked ? 'fill-[#25282B] text-[#25282B]' : 'text-[#C8CBCB]'
                    }`}
                  />
                  <span className="text-[11px] font-medium">{setup.likes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
