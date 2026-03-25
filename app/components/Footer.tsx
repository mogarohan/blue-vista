import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full rounded-t-[3rem] mt-24 bg-[#f2f3fa] border-t border-[#e1e2e9] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#b0ddfd]/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-20 max-w-7xl mx-auto font-['Inter'] text-sm leading-relaxed">
        <div className="col-span-1 md:col-span-1">
          <div className="text-2xl font-black text-[#002559] mb-6 font-['Plus_Jakarta_Sans']">Blue Vista</div>
          <p className="text-[#434751] max-w-xs">Redefining hydration through the lens of digital elegance and sustainable luxury since 2024.</p>
        </div>
        <div>
          <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-[#002559] mb-6 uppercase tracking-widest text-xs">Resources</h4>
          <ul className="space-y-4">
            <li><Link href="#" className="text-[#434751] hover:text-[#002559] hover:translate-x-1 inline-block transition-transform">Sustainability</Link></li>
            <li><Link href="#" className="text-[#434751] hover:text-[#002559] hover:translate-x-1 inline-block transition-transform">Careers</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-[#002559] mb-6 uppercase tracking-widest text-xs">Company</h4>
          <ul className="space-y-4">
            <li><Link href="#" className="text-[#434751] hover:text-[#002559] hover:translate-x-1 inline-block transition-transform">Privacy Policy</Link></li>
            <li><Link href="#" className="text-[#434751] hover:text-[#002559] hover:translate-x-1 inline-block transition-transform">Terms of Service</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-[#002559] mb-6 uppercase tracking-widest text-xs">Social</h4>
          <div className="flex gap-4">
            <Link href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#002559] shadow-sm hover:scale-110 hover:bg-[#002559] hover:text-white transition-all">
              <span className="material-symbols-outlined text-lg">public</span>
            </Link>
            <Link href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#002559] shadow-sm hover:scale-110 hover:bg-[#002559] hover:text-white transition-all">
              <span className="material-symbols-outlined text-lg">alternate_email</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-12 py-8 border-t border-[#e1e2e9] flex flex-col md:flex-row justify-between items-center">
        <p className="text-[#747782] text-xs font-semibold">© 2026 Blue Vista Digital Identity. All rights reserved.</p>
      </div>
    </footer>
  );
}