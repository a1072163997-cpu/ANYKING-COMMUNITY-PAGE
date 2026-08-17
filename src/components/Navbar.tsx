import React, { useState } from 'react';
import { Globe, Menu, X, ChevronDown, ShoppingBag, Sparkles, ExternalLink } from 'lucide-react';

interface NavbarProps {
  onOpenShareModal: () => void;
  onOpenShopDrawer: () => void;
  onExploreClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenShareModal,
  onOpenShopDrawer,
  onExploreClick,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const languages = [
    { code: 'EN', label: 'English (US)' },
    { code: '中文', label: '简体中文' },
    { code: 'JA', label: '日本語' },
    { code: 'DE', label: 'Deutsch' },
    { code: 'FR', label: 'Français' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F6F4EF]/90 backdrop-blur-md border-b border-[#C8CBCB]/70 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <div className="flex items-center gap-12">
            <a 
              href="#" 
              id="brand-logo-link"
              className="flex items-center gap-2.5 group focus:outline-none"
            >
              {/* Geometric Folded screens logo mark */}
              <div className="w-8 h-8 flex items-center justify-center">
                <svg viewBox="0 0 32 32" className="w-8 h-8 text-[#25282B] fill-current" aria-hidden="true">
                  {/* Left wing screen */}
                  <path d="M4 8.5L10 6.5V25.5L4 23.5V8.5Z" opacity="0.8" />
                  {/* Center main screen */}
                  <path d="M11.5 6H20.5V26H11.5V6Z" />
                  {/* Right wing screen */}
                  <path d="M22 6.5L28 8.5V23.5L22 25.5V6.5Z" opacity="0.8" />
                </svg>
              </div>
              <span className="font-extrabold text-2xl tracking-[0.18em] text-[#25282B] font-display transition-colors">
                ANYKING
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8 text-[15px] font-medium text-[#5E6265]">
              {/* Products Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('products')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button 
                  id="nav-products-btn"
                  className="flex items-center gap-1 hover:text-[#25282B] transition-colors py-2"
                >
                  Products
                  <ChevronDown className="w-3.5 h-3.5 opacity-60 text-[#5E6265]" />
                </button>

                {activeDropdown === 'products' && (
                  <div className="absolute top-full left-0 w-64 pt-2 shadow-xl z-50">
                    <div className="bg-[#F6F4EF] rounded-xl border border-[#C8CBCB] p-3 shadow-lg flex flex-col gap-1">
                      <button 
                        onClick={onOpenShopDrawer}
                        className="text-left p-2.5 rounded-lg hover:bg-[#E6DDCE]/40 transition-colors group"
                      >
                        <div className="font-semibold text-[#25282B] text-sm flex items-center justify-between">
                          TriScreen Pro 14.2"
                          <span className="text-[10px] bg-[#25282B] text-[#F6F4EF] px-1.5 py-0.5 rounded font-mono">OLED</span>
                        </div>
                        <p className="text-xs text-[#5E6265] mt-0.5">Foldable dual wing studio monitor</p>
                      </button>
                      <button 
                        onClick={onOpenShopDrawer}
                        className="text-left p-2.5 rounded-lg hover:bg-[#E6DDCE]/40 transition-colors group"
                      >
                        <div className="font-semibold text-[#25282B] text-sm flex items-center justify-between">
                          TriScreen Max 15.6"
                          <span className="text-[10px] bg-[#25282B] text-[#E6DDCE] px-1.5 py-0.5 rounded font-mono border border-[#E6DDCE]/30">4K</span>
                        </div>
                        <p className="text-xs text-[#5E6265] mt-0.5">High-luminance dual display</p>
                      </button>
                      <button 
                        onClick={onOpenShopDrawer}
                        className="text-left p-2.5 rounded-lg hover:bg-[#E6DDCE]/40 transition-colors group border-t border-[#C8CBCB]/50 mt-1 pt-2"
                      >
                        <div className="font-medium text-[#25282B] text-xs flex items-center gap-1">
                          <ShoppingBag className="w-3.5 h-3.5 text-[#5E6265]" />
                          View All Accessories & Stands
                        </div>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Solutions Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('solutions')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button 
                  id="nav-solutions-btn"
                  className="flex items-center gap-1 hover:text-[#25282B] transition-colors py-2"
                >
                  Solutions
                  <ChevronDown className="w-3.5 h-3.5 opacity-60 text-[#5E6265]" />
                </button>
                {activeDropdown === 'solutions' && (
                  <div className="absolute top-full left-0 w-56 pt-2 shadow-xl z-50">
                    <div className="bg-[#F6F4EF] rounded-xl border border-[#C8CBCB] p-2.5 shadow-lg flex flex-col gap-1 text-sm">
                      <a href="#featured-unfolds" className="p-2 rounded-lg hover:bg-[#E6DDCE]/40 text-[#25282B] block">Digital Nomads & Travel</a>
                      <a href="#featured-unfolds" className="p-2 rounded-lg hover:bg-[#E6DDCE]/40 text-[#25282B] block">Software Engineers</a>
                      <a href="#featured-unfolds" className="p-2 rounded-lg hover:bg-[#E6DDCE]/40 text-[#25282B] block">Financial & Day Traders</a>
                      <a href="#featured-unfolds" className="p-2 rounded-lg hover:bg-[#E6DDCE]/40 text-[#25282B] block">Designers & Video Editors</a>
                    </div>
                  </div>
                )}
              </div>

              {/* Active Community Tab */}
              <a 
                href="#featured-unfolds" 
                id="nav-community-link"
                className="relative text-[#25282B] font-semibold py-2 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#25282B]"
              >
                Community
              </a>

              <a 
                href="#how-to-join" 
                id="nav-support-link"
                className="hover:text-[#25282B] transition-colors py-2"
              >
                Support
              </a>

              <a 
                href="#footer" 
                id="nav-about-link"
                className="hover:text-[#25282B] transition-colors py-2"
              >
                About
              </a>
            </nav>
          </div>

          {/* Right Header Actions */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Language Selector */}
            <div className="relative">
              <button
                id="lang-selector-btn"
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center gap-1.5 text-sm font-medium text-[#5E6265] hover:text-[#25282B] transition-colors py-1.5 px-2 rounded-lg hover:bg-[#E6DDCE]/30 border border-transparent hover:border-[#C8CBCB]/60"
                aria-label="Language selector"
              >
                <Globe className="w-4 h-4 text-[#5E6265]" />
                <span>{selectedLang}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60 text-[#5E6265]" />
              </button>

              {isLangDropdownOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-[#F6F4EF] rounded-xl border border-[#C8CBCB] shadow-lg py-1 z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setSelectedLang(lang.code);
                        setIsLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs font-medium flex items-center justify-between transition-colors ${
                        selectedLang === lang.code ? 'bg-[#E6DDCE]/50 font-semibold text-[#25282B]' : 'text-[#5E6265] hover:bg-[#E6DDCE]/30'
                      }`}
                    >
                      {lang.label}
                      {selectedLang === lang.code && <span className="w-1.5 h-1.5 rounded-full bg-[#25282B]"></span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Shop Now Primary Button */}
            <button
              id="header-shop-now-btn"
              onClick={onOpenShopDrawer}
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-[#F6F4EF] bg-[#25282B] hover:bg-[#1A1C1E] rounded-lg transition-all shadow-sm hover:shadow-md hover:ring-2 hover:ring-[#E6DDCE]/40 active:scale-98 cursor-pointer"
            >
              Shop Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-shop-btn"
              onClick={onOpenShopDrawer}
              className="px-3.5 py-1.5 text-xs font-semibold text-[#F6F4EF] bg-[#25282B] rounded-lg"
            >
              Shop
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-[#25282B] hover:bg-[#E6DDCE]/30 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#F6F4EF] border-b border-[#C8CBCB] px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-2 text-base font-medium text-[#25282B]">
            <button 
              onClick={() => { onOpenShopDrawer(); setIsMobileMenuOpen(false); }} 
              className="text-left py-2 px-3 rounded-lg hover:bg-[#E6DDCE]/30 flex items-center justify-between"
            >
              <span>Products</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            <a 
              href="#featured-unfolds" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="py-2 px-3 rounded-lg bg-[#E6DDCE]/50 font-semibold text-[#25282B]"
            >
              Community Feed
            </a>
            <a 
              href="#community-map" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="py-2 px-3 rounded-lg hover:bg-[#E6DDCE]/30"
            >
              Global World Map
            </a>
            <a 
              href="#how-to-join" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="py-2 px-3 rounded-lg hover:bg-[#E6DDCE]/30"
            >
              How to Join
            </a>
          </div>

          <div className="pt-3 border-t border-[#C8CBCB] flex items-center justify-between">
            <button
              onClick={() => { onOpenShareModal(); setIsMobileMenuOpen(false); }}
              className="w-full mr-2 py-2.5 text-center text-sm font-semibold bg-white border border-[#C8CBCB] text-[#25282B] rounded-lg shadow-sm hover:bg-[#E6DDCE]/20"
            >
              Share Your Setup
            </button>
            <button
              onClick={() => { onOpenShopDrawer(); setIsMobileMenuOpen(false); }}
              className="w-full ml-2 py-2.5 text-center text-sm font-semibold text-white bg-[#25282B] rounded-lg shadow-sm"
            >
              Shop Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
