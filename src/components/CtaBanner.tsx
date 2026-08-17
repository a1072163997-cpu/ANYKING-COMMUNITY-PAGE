import React from 'react';
import { ArrowRight, Sparkles, Monitor } from 'lucide-react';

interface CtaBannerProps {
  onOpenShareModal: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenShareModal }) => {
  return (
    <section className="py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#C8CBCB]/70 shadow-2xs overflow-hidden relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Title */}
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#25282B] font-display tracking-tight leading-tight">
              Your space. Your story. <br />
              <span className="text-[#25282B]">Let's unfold it together.</span>
            </h2>
          </div>

          {/* Middle Action & Subtext */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start gap-4">
            <button
              id="cta-share-setup-btn"
              onClick={onOpenShareModal}
              className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#25282B] hover:bg-[#1A1C1E] text-[#F6F4EF] text-sm font-semibold rounded-lg shadow-sm hover:shadow-md hover:ring-2 hover:ring-[#E6DDCE]/50 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer shrink-0"
            >
              <span>Share Your Setup</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-xs sm:text-sm text-[#5E6265] max-w-xs leading-relaxed">
              Be part of a global community that works smarter, from anywhere.
            </p>
          </div>

          {/* Right Product Hardware Render (Foldable Triple Monitors on Laptop) */}
          <div className="lg:col-span-4 flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[290px] h-[130px] flex items-center justify-center">
              
              {/* Stylized realistic 3-panel hardware graphic matching VI */}
              <div className="w-full flex items-center justify-center gap-1">
                
                {/* Left Panel */}
                <div className="w-[85px] h-[85px] bg-[#25282B] rounded-sm border border-[#C8CBCB] shadow-md transform -skew-y-3 flex flex-col overflow-hidden relative">
                  <div className="w-full h-full bg-gradient-to-br from-[#25282B] to-[#1A1C1E] p-1.5 flex flex-col justify-between">
                    <div className="w-full h-2 bg-[#E6DDCE]/20 rounded-xs" />
                    <div className="text-[7px] text-[#E6DDCE] font-mono flex items-center justify-between">
                      <span>4K OLED</span>
                      <span>14.2"</span>
                    </div>
                  </div>
                  {/* Hinge */}
                  <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#1A1C1E] border-l border-[#C8CBCB]/40" />
                </div>

                {/* Center Laptop */}
                <div className="w-[110px] h-[95px] bg-[#25282B] rounded-xs border border-[#C8CBCB] shadow-xl flex flex-col relative z-10">
                  <div className="w-full h-[76px] bg-gradient-to-b from-[#25282B] to-[#1A1C1E] p-1.5 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-[8px] text-[#F6F4EF]/80 font-mono">
                      <span>ANYKING STUDIO</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E6DDCE]" />
                    </div>
                    <div className="grid grid-cols-2 gap-1 my-auto">
                      <div className="h-6 bg-white/10 rounded-xs border border-white/5" />
                      <div className="h-6 bg-white/10 rounded-xs border border-white/5" />
                    </div>
                  </div>
                  {/* Laptop base with keyboard */}
                  <div className="w-[124px] h-[14px] -ml-[7px] bg-[#33373B] border-t border-[#C8CBCB]/60 rounded-b-sm shadow-md flex items-center justify-center">
                    <div className="w-6 h-1.5 bg-[#25282B] rounded-xs border border-[#C8CBCB]/30" />
                  </div>
                </div>

                {/* Right Panel */}
                <div className="w-[85px] h-[85px] bg-[#25282B] rounded-sm border border-[#C8CBCB] shadow-md transform skew-y-3 flex flex-col overflow-hidden relative">
                  {/* Hinge */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#1A1C1E] border-r border-[#C8CBCB]/40" />
                  <div className="w-full h-full bg-gradient-to-bl from-[#25282B] to-[#1A1C1E] p-1.5 flex flex-col justify-between pl-2">
                    <div className="w-full h-2 bg-[#C8CBCB]/20 rounded-xs" />
                    <div className="text-[7px] text-[#C8CBCB] font-mono flex items-center justify-between">
                      <span>HDR 10+</span>
                      <span>120Hz</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
