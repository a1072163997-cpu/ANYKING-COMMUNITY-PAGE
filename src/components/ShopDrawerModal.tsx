import React, { useState } from 'react';
import { X, Star, Check, ShoppingBag, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import { ProductItem } from '../types';

interface ShopDrawerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShopDrawerModal: React.FC<ShopDrawerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [addedItem, setAddedItem] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAddToCart = (product: ProductItem) => {
    setAddedItem(product.id);
    setTimeout(() => {
      setAddedItem(null);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-[#F6F4EF] w-full max-w-md h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-300 border-l border-[#C8CBCB]/70"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#C8CBCB]/60 flex items-center justify-between bg-white">
          <div>
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#25282B] uppercase font-display">
              ANYKING HARDWARE
            </div>
            <h2 className="text-xl font-extrabold text-[#25282B] font-display">
              Official Store
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#5E6265] hover:text-[#25282B] hover:bg-[#F6F4EF] transition-colors"
            aria-label="Close shop drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Items List */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1 bg-[#F6F4EF]">
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl border border-[#C8CBCB]/70 p-4 shadow-2xs hover:shadow-md transition-shadow relative"
            >
              {product.badge && (
                <span className="absolute top-3 right-3 bg-[#25282B] text-[#F6F4EF] text-[10px] font-bold px-2 py-0.5 rounded uppercase font-display tracking-wider">
                  {product.badge}
                </span>
              )}

              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-[#F6F4EF] border border-[#C8CBCB]/40 shrink-0">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-1">
                  <h3 className="font-bold text-sm text-[#25282B] leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#5E6265] leading-tight">
                    {product.subtitle}
                  </p>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="font-bold text-base text-[#25282B]">
                      {product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-[#5E6265]/70 line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1 text-[11px] text-[#25282B] font-semibold">
                    <Star className="w-3 h-3 fill-[#25282B] text-[#25282B]" />
                    <span>{product.rating}</span>
                    <span className="text-[#5E6265] font-normal">({product.reviewsCount})</span>
                  </div>
                </div>
              </div>

              {/* Feature bullets */}
              <div className="mt-3 pt-3 border-t border-[#C8CBCB]/40 space-y-1">
                {product.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[11px] text-[#5E6265]">
                    <Check className="w-3 h-3 text-[#25282B] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleAddToCart(product)}
                className={`w-full mt-3 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  addedItem === product.id
                    ? 'bg-[#25282B] text-[#F6F4EF] ring-2 ring-[#E6DDCE]'
                    : 'bg-[#25282B] hover:bg-[#1A1C1E] text-[#F6F4EF]'
                }`}
              >
                {addedItem === product.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#E6DDCE]" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Order Now ({product.price})</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Footer Checkout */}
        <div className="p-6 border-t border-[#C8CBCB]/60 bg-white space-y-3">
          <div className="flex items-center justify-between text-xs text-[#5E6265]">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#25282B]" />
              Free Worldwide Express Delivery
            </span>
            <span className="font-semibold text-[#25282B]">In Stock</span>
          </div>

          <button
            onClick={() => alert('Proceeding to ANYKING official checkout...')}
            className="w-full py-3 bg-[#25282B] hover:bg-[#1A1C1E] text-[#F6F4EF] text-sm font-semibold rounded-lg shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
