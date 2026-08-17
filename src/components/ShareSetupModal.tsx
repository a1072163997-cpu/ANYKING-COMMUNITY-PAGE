import React, { useState } from 'react';
import { X, Upload, Sparkles, Check, Image as ImageIcon, MapPin, Laptop, Tag } from 'lucide-react';
import { SetupItem, SetupCategory } from '../types';

interface ShareSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSetup: (newSetup: SetupItem) => void;
}

const PRESET_PHOTOS = [
  {
    label: 'Cozy Café Corner',
    url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85',
  },
  {
    label: 'Modern Flight Lounge',
    url: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=1200&q=85',
  },
  {
    label: 'Boutique Hotel Suite',
    url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85',
  },
  {
    label: 'Minimal Home Studio',
    url: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=1200&q=85',
  },
];

export const ShareSetupModal: React.FC<ShareSetupModalProps> = ({
  isOpen,
  onClose,
  onAddSetup,
}) => {
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState('Kyoto Tea House');
  const [category, setCategory] = useState<SetupCategory>('Café');
  const [author, setAuthor] = useState('');
  const [authorHandle, setAuthorHandle] = useState('@');
  const [location, setLocation] = useState('Kyoto, Japan');
  const [country, setCountry] = useState('Japan');
  const [imageUrl, setImageUrl] = useState(PRESET_PHOTOS[0].url);
  const [customPhotoInput, setCustomPhotoInput] = useState('');
  const [story, setStory] = useState('');
  const [deviceSpec, setDeviceSpec] = useState('ANYKING TriScreen Pro 14.2" + MacBook Pro M3');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalPhoto = customPhotoInput.trim() ? customPhotoInput.trim() : imageUrl;
    const finalHandle = authorHandle.startsWith('@') ? authorHandle : `@${authorHandle}`;

    const newSetup: SetupItem = {
      id: `setup-custom-${Date.now()}`,
      title: title.trim() || `${location} Setup`,
      tag: tag.trim() || location,
      category,
      imageUrl: finalPhoto,
      author: author.trim() || 'Community Creator',
      authorHandle: finalHandle || '@creator',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      location: location.trim() || 'Global Nomad',
      country: country.trim() || 'Global',
      likes: 1,
      hasLiked: true,
      date: 'Just now',
      deviceSpec: deviceSpec.trim() || 'ANYKING Portable Monitors',
      story: story.trim() || 'Sharing my mobile multi-display productivity setup with the ANYKING community.',
      gearList: ['ANYKING Foldable Monitors', 'USB-C Single Cable', 'Laptop'],
    };

    onAddSetup(newSetup);
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl border border-[#C8CBCB]/70 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-[#C8CBCB]/40 flex items-center justify-between z-10">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#25282B] uppercase font-display tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#25282B]" />
              <span>ANYKING Community Showcase</span>
            </div>
            <h2 className="text-xl font-bold text-[#25282B] font-display">
              Share Your Setup
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#5E6265] hover:text-[#25282B] hover:bg-[#F6F4EF] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-12 text-center flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#E6DDCE]/50 text-[#25282B] border border-[#C8CBCB] flex items-center justify-center animate-bounce">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h3 className="text-2xl font-bold text-[#25282B] font-display">
              Setup Unfolded!
            </h3>
            <p className="text-sm text-[#5E6265] max-w-sm">
              Your setup has been published to the community feed. Thank you for showing us where you unfold!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5 text-sm">
            {/* Choose or upload photo */}
            <div>
              <label className="block text-xs font-bold text-[#25282B] uppercase tracking-wider mb-2">
                1. Select or Paste Workspace Photo
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                {PRESET_PHOTOS.map((photo) => (
                  <button
                    key={photo.label}
                    type="button"
                    onClick={() => {
                      setImageUrl(photo.url);
                      setCustomPhotoInput('');
                    }}
                    className={`relative rounded-lg overflow-hidden h-20 border-2 transition-all group text-left ${
                      imageUrl === photo.url && !customPhotoInput
                        ? 'border-[#25282B] ring-2 ring-[#25282B]/20'
                        : 'border-[#C8CBCB] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={photo.url} alt={photo.label} className="w-full h-full object-cover" />
                    <span className="absolute inset-0 bg-black/40 flex items-end p-1.5 text-[10px] font-semibold text-white">
                      {photo.label}
                    </span>
                  </button>
                ))}
              </div>

              <div className="relative">
                <input
                  type="url"
                  value={customPhotoInput}
                  onChange={(e) => setCustomPhotoInput(e.target.value)}
                  placeholder="Or paste an image URL (Unsplash, Imgur, direct link)"
                  className="w-full bg-[#F6F4EF] border border-[#C8CBCB] rounded-lg px-3.5 py-2 text-xs text-[#25282B] placeholder:text-[#5E6265]/60 focus:outline-none focus:ring-1 focus:ring-[#25282B]"
                />
              </div>
            </div>

            {/* Setup Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#25282B] uppercase tracking-wider mb-1">
                  Setup Tag / Location Name
                </label>
                <input
                  type="text"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  placeholder="e.g. Tokyo Café, Airport Gate B, etc."
                  required
                  className="w-full bg-[#F6F4EF] border border-[#C8CBCB] rounded-lg px-3 py-2 text-xs text-[#25282B] focus:outline-none focus:ring-1 focus:ring-[#25282B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#25282B] uppercase tracking-wider mb-1">
                  Environment / Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as SetupCategory)}
                  className="w-full bg-[#F6F4EF] border border-[#C8CBCB] rounded-lg px-3 py-2 text-xs text-[#25282B] focus:outline-none focus:ring-1 focus:ring-[#25282B]"
                >
                  <option value="Café">Café</option>
                  <option value="Airport">Airport</option>
                  <option value="Hotel">Hotel</option>
                  <option value="Train">Train & Transit</option>
                  <option value="Co-working">Co-working Space</option>
                  <option value="Remote Desk">Remote Desk</option>
                  <option value="Outdoor">Outdoor / Nature</option>
                </select>
              </div>
            </div>

            {/* Creator Handles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#25282B] uppercase tracking-wider mb-1">
                  Your Handle (Instagram / X)
                </label>
                <input
                  type="text"
                  value={authorHandle}
                  onChange={(e) => setAuthorHandle(e.target.value)}
                  placeholder="@yourhandle"
                  required
                  className="w-full bg-[#F6F4EF] border border-[#C8CBCB] rounded-lg px-3 py-2 text-xs text-[#25282B] focus:outline-none focus:ring-1 focus:ring-[#25282B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#25282B] uppercase tracking-wider mb-1">
                  Location (City, Country)
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Lisbon, Portugal"
                  required
                  className="w-full bg-[#F6F4EF] border border-[#C8CBCB] rounded-lg px-3 py-2 text-xs text-[#25282B] focus:outline-none focus:ring-1 focus:ring-[#25282B]"
                />
              </div>
            </div>

            {/* Hardware spec */}
            <div>
              <label className="block text-xs font-bold text-[#25282B] uppercase tracking-wider mb-1">
                ANYKING Monitor & Laptop Model
              </label>
              <input
                type="text"
                value={deviceSpec}
                onChange={(e) => setDeviceSpec(e.target.value)}
                placeholder="e.g. ANYKING TriScreen Pro 14.2 + MacBook Pro 16"
                className="w-full bg-[#F6F4EF] border border-[#C8CBCB] rounded-lg px-3 py-2 text-xs text-[#25282B] focus:outline-none focus:ring-1 focus:ring-[#25282B]"
              />
            </div>

            {/* Short story */}
            <div>
              <label className="block text-xs font-bold text-[#25282B] uppercase tracking-wider mb-1">
                Your Productivity Story
              </label>
              <textarea
                rows={3}
                value={story}
                onChange={(e) => setStory(e.target.value)}
                placeholder="How does unfolding multiple screens power your workflow on the move?"
                className="w-full bg-[#F6F4EF] border border-[#C8CBCB] rounded-lg p-3 text-xs text-[#25282B] focus:outline-none focus:ring-1 focus:ring-[#25282B]"
              />
            </div>

            {/* Action buttons */}
            <div className="pt-3 border-t border-[#C8CBCB]/40 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg border border-[#C8CBCB] text-xs font-semibold text-[#5E6265] hover:text-[#25282B] hover:bg-[#F6F4EF] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-[#25282B] hover:bg-[#1A1C1E] text-xs font-semibold text-[#F6F4EF] shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                Publish to Community
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
