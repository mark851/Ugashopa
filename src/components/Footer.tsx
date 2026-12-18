import React from 'react';
import { MessageCircle, Star, Store } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/catalog';
import { AccountTab } from '../types';

interface FooterProps {
  onSelectCategory: (category: string) => void;
  onOpenAccount: (tab: AccountTab) => void;
  onOpenHelp: () => void;
  onOpenSellerCenter: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenAccount,
  onOpenHelp,
  onOpenSellerCenter,
}) => {
  return (
    <footer className="bg-[#282828] text-[#D4D4D8] mt-10 pb-20 md:pb-8">
      {/* Top Dark Promo Strip */}
      <div className="bg-[#323232] border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded bg-[#DC2626] text-white flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 fill-white" />
            </span>
            <div>
              <p className="font-display font-extrabold text-base text-white tracking-tight">
                UGASHOPA
              </p>
              <p className="text-xs text-[#A1A1AA]">
                Uganda&apos;s Premier Online Fashion, Jewelry, Bag &amp; Atelier Marketplace
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenSellerCenter}
              className="inline-flex items-center gap-2 bg-white text-[#282828] hover:bg-[#FEF2F2] text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors cursor-pointer"
            >
              <Store className="w-4 h-4 text-[#DC2626]" />
              <span>Sell Your Products</span>
            </button>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order / Wholesale on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Links Grid */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
        <div>
          <h4 className="font-bold uppercase tracking-wider text-white mb-3">Need Help?</h4>
          <ul className="space-y-2">
            <li>
              <button type="button" onClick={onOpenHelp} className="hover:text-[#DC2626] cursor-pointer">
                Help Center &amp; Order Lookup
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenAccount('orders')} className="hover:text-[#DC2626] cursor-pointer">
                Track Your Package
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenHelp} className="hover:text-[#DC2626] cursor-pointer">
                Uganda Delivery Rates
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenHelp} className="hover:text-[#DC2626] cursor-pointer">
                7-Day Return Policy
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-wider text-white mb-3">Shop Categories</h4>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
            <li>
              <button type="button" onClick={() => onSelectCategory('Clothes')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Clothes
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Shoes')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Shoes
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Handbags & Backpacks')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Handbags
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Watches')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Watches
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Wigs & Hair')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Wigs &amp; Hair
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Beauty & Perfumes')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Beauty &amp; Scents
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Phones')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Phones
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Electronics & Gadgets')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Electronics
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Kids & Baby')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Kids &amp; Baby
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Home & Living')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Home &amp; Living
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Earrings & Necklaces')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Jewelry
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Bag Beads')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Bag Beads
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Traditional & Cultural Wear')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Traditional Wear
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Kitchen & Dining')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Kitchen &amp; Dining
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Gifts & Hampers')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Gifts &amp; Hampers
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory('Wholesale & Bulk Packs')} className="hover:text-[#DC2626] cursor-pointer text-left">
                Wholesale Lots
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-wider text-white mb-3">My Account</h4>
          <ul className="space-y-2">
            <li>
              <button type="button" onClick={() => onOpenAccount('orders')} className="hover:text-[#DC2626] cursor-pointer">
                My Orders
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenAccount('wishlist')} className="hover:text-[#DC2626] cursor-pointer">
                Saved Items
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenAccount('addresses')} className="hover:text-[#DC2626] cursor-pointer">
                Address Book
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenAccount('vouchers')} className="hover:text-[#DC2626] cursor-pointer">
                Voucher Hub
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-wider text-white mb-3">Payment Methods</h4>
          <ul className="space-y-2 text-[#A1A1AA]">
            <li>Cash on Delivery (Uganda)</li>
            <li>MTN Mobile Money (MoMo)</li>
            <li>Airtel Money</li>
            <li>WhatsApp Concierge Invoice</li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#A1A1AA]">
        <span>© {new Date().getFullYear()} UGASHOPA. All rights reserved.</span>
        <span>Kampala · Wakiso · Entebbe · Jinja · Mbarara · Gulu</span>
      </div>
    </footer>
  );
};
