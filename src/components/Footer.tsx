import React, { useState } from 'react';
import { Mail, Check, ArrowRight, Shield, RefreshCw, Truck } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer id="footer" className="mt-12 border-t border-[#C8CBCB]/70 bg-[#F6F4EF] text-[#5E6265] text-sm">
      
      {/* Value props ribbon */}
      <div className="border-b border-[#C8CBCB]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-[#25282B]">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-[#C8CBCB] shadow-2xs shrink-0">
              <Truck className="w-5 h-5 text-[#25282B]" />
            </div>
            <div>
              <div className="font-bold text-xs sm:text-sm font-display text-[#25282B]">Worldwide Express Shipping</div>
              <div className="text-xs text-[#5E6265]">Free delivery on orders over $150</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-[#C8CBCB] shadow-2xs shrink-0">
              <RefreshCw className="w-5 h-5 text-[#25282B]" />
            </div>
            <div>
              <div className="font-bold text-xs sm:text-sm font-display text-[#25282B]">30-Day Risk-Free Trial</div>
              <div className="text-xs text-[#5E6265]">Love your mobile setup or full refund</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-[#C8CBCB] shadow-2xs shrink-0">
              <Shield className="w-5 h-5 text-[#25282B]" />
            </div>
            <div>
              <div className="font-bold text-xs sm:text-sm font-display text-[#25282B]">2-Year Global Warranty</div>
              <div className="text-xs text-[#5E6265]">High-grade aircraft aluminum & OLED coverage</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 flex items-center justify-center">
                <svg viewBox="0 0 32 32" className="w-7 h-7 text-[#25282B] fill-current" aria-hidden="true">
                  <path d="M4 8.5L10 6.5V25.5L4 23.5V8.5Z" opacity="0.8" />
                  <path d="M11.5 6H20.5V26H11.5V6Z" />
                  <path d="M22 6.5L28 8.5V23.5L22 25.5V6.5Z" opacity="0.8" />
                </svg>
              </div>
              <span className="font-extrabold text-xl tracking-[0.18em] text-[#25282B] font-display">
                ANYKING
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#5E6265] leading-relaxed max-w-sm">
              Engineering the world's most versatile foldable triple-screen portable monitors for creators, nomads, developers, and global executives.
            </p>
            <div className="text-xs text-[#5E6265]/80">
              #ShowUsWhereYouUnfold • Designed in Tokyo & California
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-bold text-xs font-display text-[#25282B] uppercase tracking-wider">
              Products
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#featured-unfolds" className="hover:text-[#25282B] transition-colors">TriScreen Pro 14.2"</a></li>
              <li><a href="#featured-unfolds" className="hover:text-[#25282B] transition-colors">TriScreen Max 15.6"</a></li>
              <li><a href="#featured-unfolds" className="hover:text-[#25282B] transition-colors">Magnetic Leather Folio</a></li>
              <li><a href="#featured-unfolds" className="hover:text-[#25282B] transition-colors">65W GaN Prime Hub</a></li>
              <li><a href="#featured-unfolds" className="hover:text-[#25282B] transition-colors">Universal Laptop Clamp</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="font-bold text-xs font-display text-[#25282B] uppercase tracking-wider">
              Community
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#featured-unfolds" className="hover:text-[#25282B] transition-colors">Show Us Where You Unfold</a></li>
              <li><a href="#community-map" className="hover:text-[#25282B] transition-colors">Global Creator Map</a></li>
              <li><a href="#how-to-join" className="hover:text-[#25282B] transition-colors">Submission Guidelines</a></li>
              <li><a href="#featured-unfolds" className="hover:text-[#25282B] transition-colors">Ambassador Program</a></li>
              <li><a href="#featured-unfolds" className="hover:text-[#25282B] transition-colors">Monthly Gear Drop</a></li>
            </ul>
          </div>

          {/* Newsletter signup */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold text-xs font-display text-[#25282B] uppercase tracking-wider">
              Unfold Dispatch
            </h4>
            <p className="text-xs text-[#5E6265]">
              Get monthly setup inspiration, workspace tips, and early access to limited hardware drops.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full bg-white border border-[#C8CBCB] rounded-lg px-3.5 py-2 text-xs text-[#25282B] placeholder:text-[#5E6265]/60 focus:outline-none focus:ring-1 focus:ring-[#25282B]"
              />
              <button
                type="submit"
                className="bg-[#25282B] text-[#F6F4EF] px-4 py-2 rounded-lg text-xs font-semibold hover:bg-[#1A1C1E] transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
              >
                {isSubscribed ? <Check className="w-3.5 h-3.5 text-[#E6DDCE]" /> : <span>Join</span>}
              </button>
            </form>
            {isSubscribed && (
              <p className="text-[11px] text-[#25282B] font-medium">
                ✓ Thank you for subscribing to the ANYKING community newsletter!
              </p>
            )}
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-6 border-t border-[#C8CBCB]/60 flex flex-col sm:flex-row items-center justify-between text-xs text-[#5E6265] gap-4">
          <div>
            © {new Date().getFullYear()} ANYKING Technologies Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#25282B] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#25282B] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#25282B] transition-colors">Cookie Settings</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
