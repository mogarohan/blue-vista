import React from 'react';

export default function About() {
  return (
    <main className="pt-24 pb-20">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center px-8 max-w-7xl mx-auto mb-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="z-10 space-y-6">
            <span className="font-['Space_Grotesk'] text-[#36637f] uppercase tracking-[0.2em] text-sm font-bold block bg-[#b0ddfd]/30 w-fit px-4 py-2 rounded-full">Our Legacy</span>
            <h1 className="font-['Plus_Jakarta_Sans'] text-6xl md:text-8xl font-extrabold text-[#002559] leading-[0.9] tracking-tighter">
              The Liquid <br/>Horizon.
            </h1>
            <p className="text-lg md:text-xl text-[#434751] max-w-md leading-relaxed font-['Inter']">
              Redefining the essence of purity since 1994. Blue Vista is more than a beverage; it is a commitment to the clarity of the human spirit.
            </p>
          </div>
          <div className="relative hidden md:block">
            <div className="rounded-[2.5rem] overflow-hidden aspect-square shadow-[0_20px_50px_rgba(0,37,89,0.15)] border-8 border-white hover:rotate-2 transition-transform duration-700">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9MQv5IH9bNhmgLzrZZa1G_anedafQADhuPPXSuT0m7Z0QzstFa-8AlMcjNq_60inic42zHeQ5nLAAefzaGbNRSUgvXOiGeSqcGilnvv0mwCqGwcg2NV2DsrtCdgghQsIT1edvKlZ81edRNCDDPkd3eP79wJajVwXwaapT_LFt9PH6U7IURBiLF3Qgf6A7Z0zI7yhy_WAGR06FjMv93KjNjBOS6-0Fxi0f09w5TjyWsR8FMCXldY8h8UagKs_hjtnsGKac7wuQW5fA" alt="Lifestyle" />
            </div>
          </div>
        </div>
      </section>

      {/* New Feature: Values Grid */}
      <section className="bg-[#002559] text-white py-24 px-8 rounded-[4rem] mx-4 mb-24">
        <div className="max-w-7xl mx-auto text-center space-y-16">
          <h2 className="font-['Plus_Jakarta_Sans'] text-4xl font-bold">What Drives Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4 p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined text-5xl text-[#ffe08b]">water_drop</span>
              <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold">Absolute Purity</h3>
              <p className="text-blue-200">Filtration processes that exceed global standards.</p>
            </div>
            <div className="space-y-4 p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined text-5xl text-[#b0ddfd]">eco</span>
              <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold">Sustainable</h3>
              <p className="text-blue-200">100% recyclable materials and carbon-neutral goals.</p>
            </div>
            <div className="space-y-4 p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined text-5xl text-[#83a7f4]">science</span>
              <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold">Innovation</h3>
              <p className="text-blue-200">Constantly researching optimal electrolyte balances.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}