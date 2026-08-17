import React, { useState } from 'react';
import { Instagram, Plus, Check, ExternalLink, Play, Sparkles, ShoppingBag, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SocialFollowSectionProps {
  onOpenShopDrawer?: () => void;
  onSelectSetup?: (setup: any) => void;
}

interface SocialPost {
  id: string;
  image: string;
  productThumb: string;
  productName: string;
  price: string;
  author: string;
  handle: string;
  likes: string;
  views: string;
  caption: string;
  hasShopCta?: boolean;
  aspect?: string;
  accentColor?: string;
}

const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'social-1',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85',
    productThumb: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=200&q=80',
    productName: 'ANYKING Tri-Fold Max 15.6"',
    price: '$489',
    author: 'Elena & Lucas',
    handle: '@elena_nomad',
    likes: '42.8k',
    views: '320k',
    caption: 'Outdoor team sync at our terrace hideaway. 3 screens running effortlessly off a single USB-C cable ☕✨',
  },
  {
    id: 'social-2',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85',
    productThumb: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=200&q=80',
    productName: 'Aura Horizon Duo 16" 2.5K',
    price: '$549',
    author: 'Aura Displays Official',
    handle: '@aura_displays',
    likes: '128.4k',
    views: '1.2M',
    caption: 'The satisfying click of unfolding 3 displays in under 5 seconds. Transform any tiny café table into a studio workstation 🚀',
    hasShopCta: true,
    accentColor: '#EF4444', // Red accent bar matching design
  },
  {
    id: 'social-3',
    image: 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=1200&q=85',
    productThumb: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=200&q=80',
    productName: 'StackFlow Ultra 14" Portable',
    price: '$399',
    author: 'Kaelen Vance',
    handle: '@kvance_builds',
    likes: '59.1k',
    views: '480k',
    caption: 'Hotel lounge editing setup: Timeline on the wing monitor, preview on top, code on the main display 🎬💻',
  },
];

export const SocialFollowSection: React.FC<SocialFollowSectionProps> = ({
  onOpenShopDrawer,
  onSelectSetup,
}) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [activePreviewPost, setActivePreviewPost] = useState<SocialPost | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleFollowToggle = () => {
    setIsFollowing((prev) => !prev);
    const msg = !isFollowing ? 'Following @aura_displays & @anyking_official' : 'Unfollowed account';
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handlePostClick = (post: SocialPost) => {
    if (onSelectSetup) {
      onSelectSetup({
        id: post.id,
        title: post.productName + ' - Social Spotlight',
        author: post.author,
        handle: post.handle,
        role: 'Community Creator',
        location: 'Global Community',
        category: 'Workspace',
        image: post.image,
        likes: 1240,
        views: 8900,
        story: post.caption,
        specs: {
          screens: 'Tri-Screen Foldable 15.6"',
          resolution: '2.5K QHD IPS',
          weight: '1.28 kg',
          connection: 'Single-cable USB-C with pass-through power',
          devices: ['MacBook Pro M3 Max', 'ANYKING Horizon System', 'Noise-canceling Earbuds'],
        },
      });
    } else {
      setActivePreviewPost(post);
    }
  };

  return (
    <section id="social-media" className="py-20 md:py-28 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-t border-[#C8CBCB]/70">
      {/* Top Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#25282B] tracking-tight font-display mb-4">
            Follow Us on Social Media
          </h2>
          <p className="text-base sm:text-lg text-[#5E6265] leading-relaxed">
            Today, we’re proud to have over one million followers across social media, sharing inspiration,
            showcasing their setups, and pushing us to keep innovating every day.
          </p>
        </div>

        {/* Right Social Follow Bar */}
        <div className="flex items-center gap-4 self-start md:self-end shrink-0">
          {/* Avatar with gradient ring */}
          <div className="relative group cursor-pointer">
            <div className="w-14 h-14 rounded-full p-[2.5px] bg-gradient-to-tr from-[#25282B] via-[#5E6265] to-[#E6DDCE] shadow-sm transition-transform group-hover:scale-105">
              <div className="w-full h-full rounded-full bg-[#F6F4EF] flex items-center justify-center border border-white">
                <span className="text-xs font-bold font-display text-[#25282B] tracking-tight">
                  Aura +
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-sm font-bold text-[#25282B] tracking-tight">
              @aura_displays
            </span>
            <button
              id="social-follow-btn"
              onClick={handleFollowToggle}
              className={`mt-1 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all ${
                isFollowing
                  ? 'bg-[#25282B] text-white border-[#25282B]'
                  : 'bg-white text-[#25282B] border-[#C8CBCB] hover:border-[#25282B] hover:bg-[#E6DDCE]/30'
              }`}
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{isFollowing ? 'Following' : 'Follow'}</span>
              {isFollowing && <Check className="w-3 h-3 ml-0.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Grid of 3 High-Impact Social Posts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {SOCIAL_POSTS.map((post) => (
          <div
            key={post.id}
            id={`social-card-${post.id}`}
            className="group relative rounded-2xl overflow-hidden bg-white border border-[#C8CBCB]/70 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            {/* Main Image Container */}
            <div className="relative w-full aspect-[4/5] sm:aspect-[1/1] md:aspect-[4/5] overflow-hidden bg-[#F6F4EF]">
              <img
                src={post.image}
                alt={post.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Dark subtle overlay on hover */}
              <div className="absolute inset-0 bg-[#25282B]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Instagram Icon Badge in Top Right */}
              <div className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#25282B]/50 backdrop-blur-md flex items-center justify-center text-[#F6F4EF] border border-[#C8CBCB]/30">
                <Instagram className="w-4 h-4" />
              </div>

              {/* Product Thumbnail Tag in Bottom Left */}
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  if (onOpenShopDrawer) onOpenShopDrawer();
                }}
                className="absolute bottom-4 left-4 z-10 p-1 bg-white/95 backdrop-blur-md rounded-lg shadow-md border border-[#C8CBCB]/50 flex items-center gap-2 cursor-pointer hover:bg-[#F6F4EF] transition-all transform group-hover:translate-y-[-4px]"
                title={`View ${post.productName}`}
              >
                <img
                  src={post.productThumb}
                  alt={post.productName}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-md object-cover border border-[#C8CBCB]/60"
                />
                <div className="pr-2 hidden sm:block">
                  <p className="text-[10px] font-bold text-[#25282B] leading-tight max-w-[100px] truncate">
                    {post.productName}
                  </p>
                  <p className="text-[9px] font-semibold text-[#5E6265]">
                    {post.price}
                  </p>
                </div>
              </div>

              {/* Click to inspect overlay */}
              <button
                onClick={() => handlePostClick(post)}
                className="absolute inset-0 z-0 cursor-pointer focus:outline-none"
                aria-label="View social setup details"
              />
            </div>

            {/* Bottom Special CTA / Accent if applicable (e.g. Card 2 with 'Shop the Look') */}
            {post.hasShopCta ? (
              <div className="p-3 bg-[#25282B] transition-colors">
                <button
                  id={`btn-shop-look-${post.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onOpenShopDrawer) {
                      onOpenShopDrawer();
                    }
                  }}
                  className="w-full py-2.5 px-4 rounded-full bg-[#F6F4EF] hover:bg-[#E6DDCE] text-[#25282B] font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Shop the Look</span>
                </button>
              </div>
            ) : (
              <div className="p-4 bg-white flex items-center justify-between border-t border-[#C8CBCB]/50">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#25282B]">
                    {post.handle}
                  </span>
                  <span className="text-[10px] text-[#5E6265] font-medium">
                    • {post.likes} likes
                  </span>
                </div>
                <button
                  onClick={() => handlePostClick(post)}
                  className="text-xs font-bold text-[#25282B] hover:text-[#5E6265] flex items-center gap-1 transition-colors"
                >
                  <span>Explore</span>
                  <ExternalLink className="w-3 h-3 text-[#5E6265]" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Floating toast notification for actions */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 bg-[#25282B] text-[#F6F4EF] px-5 py-3 rounded-full text-xs sm:text-sm font-medium shadow-2xl flex items-center gap-2 border border-[#C8CBCB]/40"
          >
            <Sparkles className="w-4 h-4 text-[#E6DDCE]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
