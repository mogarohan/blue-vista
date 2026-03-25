import React from 'react';

export default function News() {
  return (
    <main className="pt-32 pb-24">
      <header className="max-w-7xl mx-auto px-8 mb-20 text-center">
        <span className="font-['Space_Grotesk'] text-[#36637f] font-bold tracking-widest uppercase text-sm mb-4 block">The Newsroom</span>
        <h1 className="font-['Plus_Jakarta_Sans'] text-6xl md:text-8xl font-extrabold text-[#002559] leading-[1]">
          Moments of <br/><span className="text-[#36637f]">Refreshment.</span>
        </h1>
      </header>

      <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8 space-y-12">
          {/* Main Article */}
          <article className="group rounded-[2rem] overflow-hidden bg-white shadow-md border border-[#e1e2e9] hover:shadow-xl transition-shadow">
            <div className="aspect-video bg-[#f2f3fa] overflow-hidden">
              <img alt="News" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSUpDVL02KVUyMqMWh4KFD7C8idlHO_0N6y5V4dK9zyt-Zkie-4CzGQ5A1B7fGFJCx47SsB7rpDX7_nwmKatbWwS2LeGb73xKxKhtzlMzi2o4un3syAs-Bkma1pY-KNZEEyKfXJ2XehJ7tsBqoLgSaEjG_MRiia6HJwWhTTONBpyGYuCDlL6nqli6251_ToJyDnsIzO0nZZ9cJrEgMwBkeObkVASbefDwRHWoCQO8HEhrp_AnT1UnnHp6DEy-I7sF6S5l05pvQFYo0"/>
            </div>
            <div className="p-10">
              <div className="flex gap-4 mb-4 items-center">
                 <span className="bg-[#b0ddfd]/30 text-[#002559] px-3 py-1 rounded-full font-['Space_Grotesk'] text-xs font-bold tracking-wider">SUSTAINABILITY</span>
                 <span className="text-[#747782] text-sm font-['Space_Grotesk']">OCT 18, 2024</span>
              </div>
              <h3 className="font-['Plus_Jakarta_Sans'] text-3xl font-bold text-[#002559] mb-4">Our New Biodegradable Glass Shield Technology.</h3>
              <p className="text-[#434751] font-['Inter'] mb-6 leading-relaxed">A revolutionary new coating that ensures 100% recycling efficiency without compromising the premium tactile feel of our signature bottles.</p>
              <button className="text-[#002559] font-['Plus_Jakarta_Sans'] font-bold flex items-center gap-2 hover:gap-3 transition-all">Read Full Story <span className="material-symbols-outlined text-sm">arrow_forward</span></button>
            </div>
          </article>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
           <div className="bg-[#002559] p-10 rounded-[2rem] text-white shadow-xl">
              <span className="material-symbols-outlined text-4xl mb-4 text-[#ffe08b]">mail</span>
              <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold mb-2">Stay Refreshed</h3>
              <p className="text-blue-200 text-sm mb-6 font-['Inter']">Get the latest drops and event invites.</p>
              <input type="email" placeholder="Email address" className="w-full p-4 rounded-xl text-[#191c20] font-['Inter'] mb-4 outline-none" />
              <button className="w-full bg-[#ffe08b] text-[#241a00] py-4 rounded-xl font-['Plus_Jakarta_Sans'] font-bold hover:bg-white transition-colors">Subscribe</button>
           </div>
        </div>
      </section>
    </main>
  );
}