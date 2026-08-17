import React, { useState } from 'react';
import { X, Heart, MapPin, Share2, Sparkles, Laptop, Check, Copy } from 'lucide-react';
import { SetupItem } from '../types';

interface SetupDetailModalProps {
  setup: Partial<SetupItem> | null;
  onClose: () => void;
  onToggleLike?: (id: string) => void;
}

export const SetupDetailModal: React.FC<SetupDetailModalProps> = ({
  setup,
  onClose,
  onToggleLike,
}) => {
  const [copied, setCopied] = useState(false);

  if (!setup) return null;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-hidden shadow-2xl border border-[#C8CBCB]/70 flex flex-col md:flex-row relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-[#F6F4EF] flex items-center justify-center transition-colors"
          aria-label="Close setup view"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: High-Res Image Showcase */}
        <div className="md:w-7/12 bg-[#25282B] relative min-h-[280px] md:min-h-[480px] flex items-center justify-center overflow-hidden">
          <img
            src={setup.imageUrl}
            alt={setup.title || 'Setup photo'}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-white text-xs font-semibold">
            {setup.tag || setup.location}
          </div>
        </div>

        {/* Right: Creator Info, Gear & Story */}
        <div className="md:w-5/12 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-[#F6F4EF]">
          
          <div className="space-y-5">
            {/* Author Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={setup.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                  alt={setup.author || 'Author'}
                  className="w-10 h-10 rounded-full object-cover border border-[#C8CBCB] shadow-2xs"
                />
                <div>
                  <h4 className="font-bold text-sm text-[#25282B] leading-tight">
                    {setup.author || setup.authorHandle}
                  </h4>
                  <div className="text-xs text-[#5E6265] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#5E6265]" />
                    <span>{setup.location}</span>
                  </div>
                </div>
              </div>

              {setup.id && onToggleLike && (
                <button
                  onClick={() => onToggleLike(setup.id!)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    setup.hasLiked
                      ? 'bg-white border-[#25282B] text-[#25282B]'
                      : 'bg-white border-[#C8CBCB] text-[#5E6265] hover:bg-neutral-50'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${setup.hasLiked ? 'fill-[#25282B] text-[#25282B]' : ''}`} />
                  <span>{setup.likes || 0}</span>
                </button>
              )}
            </div>

            {/* Title & Story */}
            <div className="space-y-2">
              <h3 className="text-xl font-bold font-display text-[#25282B] tracking-tight">
                {setup.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5E6265] leading-relaxed italic bg-white p-3.5 rounded-xl border border-[#C8CBCB]/60">
                "{setup.story || 'Unfolded in seconds for seamless multitasking on the go.'}"
              </p>
            </div>

            {/* Hardware & Gear List */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold font-display uppercase tracking-wider text-[#25282B] flex items-center gap-1.5">
                <Laptop className="w-3.5 h-3.5 text-[#25282B]" />
                <span>Mobile Gear Stack</span>
              </div>

              <div className="bg-white rounded-xl p-3 border border-[#C8CBCB]/60 space-y-1.5">
                <div className="text-xs font-semibold text-[#25282B]">
                  {setup.deviceSpec || 'ANYKING TriScreen Pro 14.2" OLED Dual Display'}
                </div>
                {setup.gearList && (
                  <ul className="text-xs text-[#5E6265] space-y-1 pl-1">
                    {setup.gearList.map((gear, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-[#C8CBCB]" />
                        <span>{gear}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-6 mt-6 border-t border-[#C8CBCB]/60 flex items-center gap-3">
            <button
              onClick={handleShare}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-[#C8CBCB] rounded-lg text-xs font-semibold text-[#25282B] hover:bg-[#E6DDCE]/30 transition-colors shadow-2xs"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#25282B]" />
                  <span>Link Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Setup</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="flex-1 py-2.5 px-4 bg-[#25282B] hover:bg-[#1A1C1E] rounded-lg text-xs font-semibold text-[#F6F4EF] transition-colors shadow-2xs"
            >
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
