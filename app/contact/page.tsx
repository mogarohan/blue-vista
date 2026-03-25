import React from 'react';

export default function Contact() {
  return (
    <main className="pt-32 pb-24">
      <section className="px-8 max-w-7xl mx-auto mb-16">
        <div className="relative rounded-[3rem] overflow-hidden bg-[#002559] min-h-[350px] flex items-center p-12 lg:p-24 shadow-xl">
          <div className="absolute inset-0 opacity-20">
            <img alt="Abstract background" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANUpcOeIrWunR9lYwB6dLipef9977IluD08xJMPVIoK8W7iAfcpQE_tWR6RSgbfZuUJWCakXOrFSt05CO864blaDXDD1Q-c_36s0R53O0fioBTX04oaDXWR2KRWAfIJyykR94AL7jfiKFRHRYjzCI00K9ZXMYAWPy8w_tYxupZZuP-FmUVMbOFUCG-l3kpzQAVPGluiHj4pEs9OtFZubEPTB-I7FWoF4t46Q2156E3ObdE8DaTwHFWRG_ShM2ahhIZ9bOs3Ln_lAFu"/>
          </div>
          <div className="relative z-10 max-w-2xl text-white">
            <span className="font-['Space_Grotesk'] text-[#b0ddfd] uppercase tracking-widest text-sm mb-4 block font-bold">Get In Touch</span>
            <h1 className="text-5xl md:text-7xl font-extrabold font-['Plus_Jakarta_Sans'] tracking-tight leading-tight">Let's start a conversation.</h1>
          </div>
        </div>
      </section>

      <section className="px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7">
          <div className="bg-white p-10 md:p-14 rounded-[2.5rem] shadow-xl border border-[#e1e2e9]">
            <h2 className="text-3xl font-bold text-[#002559] mb-8 font-['Plus_Jakarta_Sans']">Send a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input className="w-full bg-[#f2f3fa] border-none rounded-xl p-5 font-['Inter'] outline-none focus:ring-2 focus:ring-[#b0ddfd] transition-shadow placeholder:text-[#747782]" placeholder="Full Name" type="text"/>
                <input className="w-full bg-[#f2f3fa] border-none rounded-xl p-5 font-['Inter'] outline-none focus:ring-2 focus:ring-[#b0ddfd] transition-shadow placeholder:text-[#747782]" placeholder="Email Address" type="email"/>
              </div>
              <textarea className="w-full bg-[#f2f3fa] border-none rounded-xl p-5 font-['Inter'] outline-none focus:ring-2 focus:ring-[#b0ddfd] transition-shadow placeholder:text-[#747782]" placeholder="How can we help you?" rows={6}></textarea>
              <button className="w-full py-5 bg-[#002559] text-white font-bold rounded-xl font-['Plus_Jakarta_Sans'] text-lg hover:shadow-lg hover:bg-[#053a81] transition-all hover:-translate-y-1">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-start gap-6 p-8 bg-white rounded-[2rem] shadow-sm border border-[#e1e2e9] hover:shadow-md transition-shadow">
            <div className="w-16 h-16 bg-[#f2f3fa] flex items-center justify-center rounded-2xl text-[#002559]">
              <span className="material-symbols-outlined text-2xl">location_on</span>
            </div>
            <div className="pt-1">
              <h4 className="font-bold text-[#002559] mb-2 font-['Plus_Jakarta_Sans'] text-xl">Headquarters</h4>
              <p className="text-[#434751] font-['Inter'] leading-relaxed">1200 Vista Plaza, Cyan District<br/>New York, NY 10012</p>
            </div>
          </div>

          <div className="flex items-start gap-6 p-8 bg-white rounded-[2rem] shadow-sm border border-[#e1e2e9] hover:shadow-md transition-shadow">
            <div className="w-16 h-16 bg-[#f2f3fa] flex items-center justify-center rounded-2xl text-[#002559]">
              <span className="material-symbols-outlined text-2xl">call</span>
            </div>
            <div className="pt-1">
              <h4 className="font-bold text-[#002559] mb-2 font-['Plus_Jakarta_Sans'] text-xl">Phone</h4>
              <p className="text-[#434751] font-['Inter'] leading-relaxed">+1 (888) BLUE-VISTA</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}