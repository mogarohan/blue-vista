import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="pt-32 pb-24">
      {/* Hero Section */}
      <header className="relative min-h-[85vh] mx-4 md:mx-8 rounded-[3rem] flex items-center overflow-hidden bg-[#f2f3fa] shadow-inner">
        <div className="max-w-7xl mx-auto px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#b0ddfd]/50 text-[#002559] rounded-full font-['Space_Grotesk'] text-sm font-bold tracking-widest border border-[#b0ddfd]">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>water_drop</span>
              ESTABLISHED 2024
            </div>
            <h1 className="text-6xl md:text-8xl font-['Plus_Jakarta_Sans'] font-extrabold text-[#002559] leading-[1.05] tracking-tighter">
              Pure Clarity.<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#36637f] to-[#b0ddfd]">Liquid Horizon.</span>
            </h1>
            <p className="text-xl text-[#434751] max-w-xl font-['Inter'] leading-relaxed">
              Experience the pinnacle of refreshment with Blue Vista. From crisp sparkling waters to revitalizing energy infusions.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/products" className="px-10 py-4 rounded-2xl bg-[#002559] text-white font-['Plus_Jakarta_Sans'] font-bold text-lg hover:shadow-2xl hover:shadow-[#002559]/30 hover:-translate-y-1 transition-all">
                Explore Collection
              </Link>
              <Link href="/about" className="px-10 py-4 rounded-2xl bg-white text-[#002559] border border-[#e1e2e9] font-['Plus_Jakarta_Sans'] font-bold text-lg hover:bg-[#f9f9ff] transition-all">
                Our Story
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative group hover:scale-[1.02] transition-transform duration-700 border-4 border-white">
              <img alt="Premium beverage bottle" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5qpY21lYs4NV0CtKl06bcFwAkYWc4ElUQh8kbIzcQWjXg-zUIJZ7Dkm8XLZaBuzFwI2pgVC-A9jDfkpAHND8G9ZWz-8jB0qiF3o-f9KvdR4ZIKqek5-f_71UeZNBEcw1wmJ8B583rkeOiE9LlVZiw7YuudCuCrh9RvVJKi1zavRJisQ5R1El6oaTkct4Gzvs0-60rMRBERlSFs-3SU5B65nZcrKs1RVI_jcro2RhktJXtxIn95Rss9jrBefWYMJ5IyxhxUphvcFGi" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002559]/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
            </div>
            {/* Background Glows */}
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#b0ddfd] rounded-full blur-[100px] -z-10"></div>
            <div className="absolute top-10 -right-20 w-64 h-64 bg-[#ffe08b] rounded-full blur-[100px] -z-10 opacity-50"></div>
          </div>
        </div>
      </header>

      {/* Value Propositions */}
      <section className="py-32 px-8 max-w-7xl mx-auto">
        <div className="mb-16 text-center space-y-4">
          <span className="font-['Space_Grotesk'] text-[#36637f] tracking-widest uppercase font-bold text-sm">Curated For You</span>
          <h2 className="text-4xl md:text-5xl font-['Plus_Jakarta_Sans'] font-extrabold text-[#002559] tracking-tight">Crafted for Every Moment</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="md:col-span-2 group relative overflow-hidden rounded-[2.5rem] bg-[#191c20] p-12 h-[450px] flex flex-col justify-end shadow-lg">
            <img alt="Artisan soft drinks" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-80 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAwUWsO7A5aKceTe0O04iBzoeq7QxnCOWMWHN8QgNovnYJkXH0N7FaHORZIpe-BDdjgRqtaQ_24sJY7n8qXQYWQGMno264iJMGPuKYLyY-49De0M23e6JOW8YOXyDIiElCabGdhEgJHTNIXpk2cWLuExjL1-1mZDOJTbyWGyvl7V2Eom_JihoB95ocPG39SPqhTGU_blKzv8yXH87ng7ksJMTu7R9vdwKJ-ppCDic1BgVLHFk8NM3Y2ajoqnF6XcKIUpHduiwguWjm" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#002559] via-transparent to-transparent opacity-90"></div>
            <div className="relative z-10 space-y-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <span className="px-4 py-1.5 bg-[#ffe08b] text-[#241a00] font-['Space_Grotesk'] text-xs font-bold rounded-full tracking-wider">SIGNATURE</span>
              <h3 className="text-4xl font-['Plus_Jakarta_Sans'] font-bold text-white">Soft Drinks</h3>
              <p className="text-blue-100 max-w-md font-['Inter'] opacity-0 group-hover:opacity-100 transition-opacity duration-500">Artisan-crafted carbonation meets exotic botanical extracts for a sophisticated indulgence.</p>
            </div>
          </div>
          {/* Card 2 */}
          <div className="group relative overflow-hidden rounded-[2.5rem] bg-[#36637f] p-12 h-[450px] flex flex-col justify-end shadow-lg">
            <img alt="Refreshing still water" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATL1m8ddOEVZQratj8IVfDxTsbrNdVoB4YMB3DT7njVGyhfk9skOTI2iQMG1DkM-223c0vnjpsIt8Ho2lrGrhuB85G9VeWJFaKo9gEo5xoR7M-WZS8j7jQwZ-9PUY_gGGYq6yFsSGLVlGG5aLsfyIR1Bo3f8yN6DbRzMZcFyvN1_wM5UdG2mRSWX_FyjMjGo-wqHzuXPcjkKgCrzotb6jxABx61gdF5IRW9brYhPgtkNhuzoUg7rO7OGm-FS8eteuOrKFWdwn-I6Kq" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#002559] to-transparent opacity-90"></div>
            <div className="relative z-10 space-y-3">
              <h3 className="text-3xl font-['Plus_Jakarta_Sans'] font-bold text-white">Still Drinks</h3>
              <p className="text-blue-100 font-['Inter']">Pure mineral balance for effortless daily hydration.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}