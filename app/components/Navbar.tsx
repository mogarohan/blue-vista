"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  // Mobile menu ko open/close karne ke liye state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Menu band karne ka function (jab link par click ho)
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,37,89,0.05)] border-b border-white/20">
      <div className="flex justify-between items-center px-4 md:px-8 py-4 max-w-full mx-auto">
        
        {/* LOGO */}
        <Link href="/" className="text-2xl font-black text-[#002559] tracking-tighter font-['Plus_Jakarta_Sans'] hover:scale-105 transition-transform">
          Blue Vista
        </Link>

        {/* DESKTOP LINKS (Hidden on mobile) */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-slate-600 hover:text-[#002559] transition-colors font-['Plus_Jakarta_Sans'] font-bold tracking-tight">Home</Link>
          <Link href="/about" className="text-slate-600 hover:text-[#002559] transition-colors font-['Plus_Jakarta_Sans'] font-bold tracking-tight">About</Link>
          <Link href="/products" className="text-slate-600 hover:text-[#002559] transition-colors font-['Plus_Jakarta_Sans'] font-bold tracking-tight">Products</Link>
          <Link href="/gallery" className="text-slate-600 hover:text-[#002559] transition-colors font-['Plus_Jakarta_Sans'] font-bold tracking-tight">Gallery</Link>
          <Link href="/news" className="text-slate-600 hover:text-[#002559] transition-colors font-['Plus_Jakarta_Sans'] font-bold tracking-tight">News</Link>
          <Link href="/contact" className="text-slate-600 hover:text-[#002559] transition-colors font-['Plus_Jakarta_Sans'] font-bold tracking-tight">Contact</Link>
        </div>

        {/* RIGHT SIDE (Icons, Buy Now & Hamburger) */}
        <div className="flex items-center gap-3 md:gap-6">
          <button className="p-2 text-[#002559] hover:bg-[#b0ddfd]/30 rounded-full transition-colors hidden sm:block">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>shopping_bag</span>
          </button>
          
          <button className="bg-gradient-to-br from-[#002559] to-[#053a81] text-white px-5 md:px-8 py-2 md:py-2.5 rounded-full font-['Plus_Jakarta_Sans'] font-bold text-sm md:text-base shadow-lg shadow-[#002559]/20 hover:shadow-[#002559]/40 hover:-translate-y-0.5 transition-all">
            Buy Now
          </button>

          {/* HAMBURGER ICON (Visible only on mobile) */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[#002559] hover:bg-slate-100 rounded-full transition-colors focus:outline-none"
          >
            <span className="material-symbols-outlined text-3xl">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-3xl border-b border-[#e1e2e9] shadow-2xl flex flex-col py-6 px-6 gap-6 transition-all">
          <Link href="/" onClick={closeMenu} className="text-slate-700 hover:text-[#002559] font-['Plus_Jakarta_Sans'] font-bold text-xl border-b border-slate-100 pb-3">Home</Link>
          <Link href="/about" onClick={closeMenu} className="text-slate-700 hover:text-[#002559] font-['Plus_Jakarta_Sans'] font-bold text-xl border-b border-slate-100 pb-3">About</Link>
          <Link href="/products" onClick={closeMenu} className="text-slate-700 hover:text-[#002559] font-['Plus_Jakarta_Sans'] font-bold text-xl border-b border-slate-100 pb-3">Products</Link>
          <Link href="/gallery" onClick={closeMenu} className="text-slate-700 hover:text-[#002559] font-['Plus_Jakarta_Sans'] font-bold text-xl border-b border-slate-100 pb-3">Gallery</Link>
          <Link href="/news" onClick={closeMenu} className="text-slate-700 hover:text-[#002559] font-['Plus_Jakarta_Sans'] font-bold text-xl border-b border-slate-100 pb-3">News</Link>
          <Link href="/contact" onClick={closeMenu} className="text-slate-700 hover:text-[#002559] font-['Plus_Jakarta_Sans'] font-bold text-xl">Contact</Link>
        </div>
      )}
    </nav>
  );
}