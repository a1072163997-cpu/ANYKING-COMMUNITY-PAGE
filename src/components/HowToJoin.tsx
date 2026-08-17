import React from 'react';
import { Camera, Tag, Award, Sparkles } from 'lucide-react';

interface HowToJoinProps {
  onOpenShareModal: () => void;
}

export const HowToJoin: React.FC<HowToJoinProps> = ({ onOpenShareModal }) => {
  return (
    <section id="how-to-join" className="py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#C8CBCB]/70 shadow-2xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Header Title with vertical divider */}
          <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start justify-between lg:justify-center border-b lg:border-b-0 lg:border-r border-[#C8CBCB]/50 pb-4 lg:pb-0 lg:pr-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#25282B] font-display tracking-tight leading-tight">
                How to Join
              </h3>
              <p className="text-[11px] text-[#5E6265] mt-0.5 hidden lg:block">3 simple steps</p>
            </div>
            <button
              onClick={onOpenShareModal}
              className="lg:hidden text-xs font-semibold text-[#25282B] underline"
            >
              Start now →
            </button>
          </div>

          {/* 3 Step Items */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
            
            {/* Step 1 */}
            <div className="flex items-start gap-3.5 group">
              <div className="w-8 h-8 rounded-full border border-[#C8CBCB] bg-[#F6F4EF] text-[#25282B] font-bold text-sm flex items-center justify-center shrink-0 group-hover:bg-[#25282B] group-hover:text-[#F6F4EF] group-hover:border-[#25282B] transition-colors">
                1
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#25282B] font-display">
                  Post your setup
                </h4>
                <p className="text-xs text-[#5E6265] leading-relaxed">
                  Snap a photo or video of your ANYKING setup in your space.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-3.5 group">
              <div className="w-8 h-8 rounded-full border border-[#C8CBCB] bg-[#F6F4EF] text-[#25282B] font-bold text-sm flex items-center justify-center shrink-0 group-hover:bg-[#25282B] group-hover:text-[#F6F4EF] group-hover:border-[#25282B] transition-colors">
                2
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#25282B] font-display">
                  Tag ANYKING
                </h4>
                <p className="text-xs text-[#5E6265] leading-relaxed">
                  Use <span className="font-mono text-[#25282B] bg-[#E6DDCE]/50 px-1 py-0.5 rounded border border-[#C8CBCB]/50">@anyking</span> and <span className="font-mono text-[#25282B] bg-[#E6DDCE]/50 px-1 py-0.5 rounded border border-[#C8CBCB]/50">#GoUnfold</span>
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-3.5 group">
              <div className="w-8 h-8 rounded-full border border-[#C8CBCB] bg-[#F6F4EF] text-[#25282B] font-bold text-sm flex items-center justify-center shrink-0 group-hover:bg-[#25282B] group-hover:text-[#F6F4EF] group-hover:border-[#25282B] transition-colors">
                3
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#25282B] font-display">
                  Get featured
                </h4>
                <p className="text-xs text-[#5E6265] leading-relaxed">
                  You might be featured on our website, socials, and campaigns.
                </p>
              </div>
            </div>

          </div>

          {/* Right Vector Illustration (Triple Screen Setup + Plant + Coffee Mug) */}
          <div className="lg:col-span-3 flex items-center justify-center lg:justify-end">
            <div className="w-full max-w-[200px] h-[75px] flex items-center justify-end text-[#C8CBCB] hover:text-[#25282B] transition-colors">
              <svg viewBox="0 0 240 90" className="w-full h-full stroke-current fill-none stroke-[1.25]" strokeLinecap="round" strokeLinejoin="round">
                {/* Potted Plant */}
                <path d="M18 68 L28 68 L26 84 L20 84 Z" />
                <path d="M19 68 C14 55 24 45 23 38 C23 48 30 55 25 68" />
                <path d="M23 48 C28 42 34 46 29 56" />

                {/* Coffee Mug */}
                <path d="M38 65 L48 65 L46 84 L40 84 Z" />
                <path d="M48 69 C53 69 53 78 47 78" />

                {/* Left Folded Wing Monitor */}
                <polygon points="65,30 95,24 95,78 65,72" />
                <line x1="70" y1="36" x2="90" y2="32" />
                
                {/* Center Laptop Main Screen */}
                <polygon points="98,22 152,22 152,76 98,76" />
                {/* Center Laptop Keyboard Base */}
                <polygon points="85,78 165,78 178,86 72,86" />
                {/* Trackpad */}
                <rect x="115" y="80" width="20" height="4" rx="1" />
                {/* Laptop keyboard lines */}
                <line x1="90" y1="80" x2="160" y2="80" strokeDasharray="3 2" />

                {/* Right Folded Wing Monitor */}
                <polygon points="155,24 185,30 185,72 155,78" />
                <line x1="160" y1="32" x2="180" y2="36" />
              </svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
