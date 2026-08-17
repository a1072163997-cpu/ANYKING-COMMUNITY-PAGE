import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedUnfolds } from './components/FeaturedUnfolds';
import { SocialFollowSection } from './components/SocialFollowSection';
import { CommunityMapAndMetrics } from './components/CommunityMapAndMetrics';
import { HowToJoin } from './components/HowToJoin';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { ShareSetupModal } from './components/ShareSetupModal';
import { SetupDetailModal } from './components/SetupDetailModal';
import { ShopDrawerModal } from './components/ShopDrawerModal';
import { INITIAL_SETUPS } from './data/mockData';
import { SetupItem } from './types';

export default function App() {
  const [setups, setSetups] = useState<SetupItem[]>(INITIAL_SETUPS);
  const [selectedSetup, setSelectedSetup] = useState<Partial<SetupItem> | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isShopDrawerOpen, setIsShopDrawerOpen] = useState(false);

  // Toggle Like Handler
  const handleToggleLike = (id: string) => {
    setSetups((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const hasLiked = !item.hasLiked;
          return {
            ...item,
            hasLiked,
            likes: hasLiked ? item.likes + 1 : Math.max(item.likes - 1, 0),
          };
        }
        return item;
      })
    );

    // Also update currently inspected setup if open
    if (selectedSetup && selectedSetup.id === id) {
      const hasLiked = !selectedSetup.hasLiked;
      setSelectedSetup((prev) =>
        prev
          ? {
              ...prev,
              hasLiked,
              likes: hasLiked ? (prev.likes || 0) + 1 : Math.max((prev.likes || 1) - 1, 0),
            }
          : null
      );
    }
  };

  // Add New Setup Submitted by User
  const handleAddSetup = (newSetup: SetupItem) => {
    setSetups((prev) => [newSetup, ...prev]);
    // Scroll to the featured section
    const elem = document.getElementById('featured-unfolds');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Smooth scroll to explore
  const handleExploreClick = () => {
    const elem = document.getElementById('featured-unfolds');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4EF] text-[#25282B] font-sans antialiased selection:bg-[#25282B] selection:text-[#F6F4EF]">
      {/* Sticky Top Navigation */}
      <Navbar
        onOpenShareModal={() => setIsShareModalOpen(true)}
        onOpenShopDrawer={() => setIsShopDrawerOpen(true)}
        onExploreClick={handleExploreClick}
      />

      {/* Main Content Showcase */}
      <main className="flex-1">
        {/* 1. Hero Section: 'Show us where you unfold' & Bento Grid */}
        <HeroSection
          onOpenShareModal={() => setIsShareModalOpen(true)}
          onExploreClick={handleExploreClick}
          onSelectSetup={(setup) => setSelectedSetup(setup)}
        />

        {/* 2. Featured Unfolds Carousel / Grid with Live Likes */}
        <FeaturedUnfolds
          setups={setups}
          onToggleLike={handleToggleLike}
          onSelectSetup={(setup) => setSelectedSetup(setup)}
          onOpenShareModal={() => setIsShareModalOpen(true)}
        />

        {/* 3. Follow Us on Social Media Section */}
        <SocialFollowSection
          onOpenShopDrawer={() => setIsShopDrawerOpen(true)}
          onSelectSetup={(setup) => setSelectedSetup(setup)}
        />

        {/* 4. Community Movement, Global World Map & Key Metrics */}
        <CommunityMapAndMetrics
          onSelectSetup={(setup) => setSelectedSetup(setup)}
        />

        {/* 4. 'How to Join' 3-Step Guide */}
        <HowToJoin
          onOpenShareModal={() => setIsShareModalOpen(true)}
        />

        {/* 5. 'Your space. Your story. Let's unfold it together.' Bottom Banner */}
        <CtaBanner
          onOpenShareModal={() => setIsShareModalOpen(true)}
        />
      </main>

      {/* Footer & Value Props */}
      <Footer />

      {/* Modals & Drawers */}
      <ShareSetupModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        onAddSetup={handleAddSetup}
      />

      <SetupDetailModal
        setup={selectedSetup}
        onClose={() => setSelectedSetup(null)}
        onToggleLike={handleToggleLike}
      />

      <ShopDrawerModal
        isOpen={isShopDrawerOpen}
        onClose={() => setIsShopDrawerOpen(false)}
      />
    </div>
  );
}
