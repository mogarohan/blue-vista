import React from 'react';

export default function Gallery() {
  return (
    <main className="pt-32 pb-24">
      <header className="max-w-7xl mx-auto px-8 mb-16 text-center">
        <span className="inline-block px-5 py-2 mb-6 bg-[#ffe08b] text-[#241a00] rounded-full font-['Space_Grotesk'] text-sm uppercase tracking-widest font-bold">Visual Journey</span>
        <h1 className="font-['Plus_Jakarta_Sans'] text-5xl md:text-7xl font-extrabold text-[#002559] tracking-tight mb-6">The Liquid Horizon</h1>
      </header>

      <section className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 md:row-span-2 rounded-[2rem] overflow-hidden group relative shadow-lg">
            <img alt="Lifestyle" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnS87SY_5CeAYdng-_YyQAxSW4J7wcUT6159Evqk8v1-NqWCW0818Chb_XJL0fZT6CBxoONdxJnVPbgMIOLP-gy7dg7ae60yKSxuJJKDWls4b5UlWVkBUP0lacsuWv2xOlTn6fcLMengMPJ3LPAK-Zxxwo6Sppt4afQWPvHzQms3zdCzUiox2LQM6PKMdGNeTQpa_T-W16X1n62IugGj5vsmu2TJOglANmX973CjivqNglvG5ccla_sccBZzSHo7lGSrg4eIOxaCCx"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#002559]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
               <h3 className="text-white font-['Plus_Jakarta_Sans'] text-3xl font-bold">Dawn Serenity</h3>
            </div>
          </div>
          <div className="rounded-[2rem] overflow-hidden group relative h-[300px] md:h-auto shadow-lg">
            <img alt="Product" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaewfBtIomqw6-avyIKtzCZ12x8LjIIA_XPccEPzrRo45aDUOS6N2uPp5IhMQh94r1hTQ5_FGJ6J33GOlQmHujZYeXvNnl3JO1RdspDv9WvEawvH_Wj_72L3bL01QxaNKdaMW8XlYAGMPhbApMzHKFp-DIdThC66v8Z4V8iLR5dJU9mzlJEYrSMw0RXS2crEAmE1umVOyqP-ltNNive1YdHq-7JjNofoUd2sP3Akwk-WfPSkqSw5C2JrCulvELy-P2sIt8LEzr7Fs3"/>
          </div>
          <div className="rounded-[2rem] overflow-hidden group relative h-[300px] md:h-auto shadow-lg">
            <img alt="Event" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuABC5dPCe6xDzMk7nVZd8ZvLmy-8NIPe5zGRo7jUvofuoptmJOi27iWSshGGD9fnInvODurKsvzYecQDu-s0NOTJVVqHkRIFl0CmJ2yNuHWG9kpUyGjwTfmZuOP55DqRsINwNRZV0Qbz2ptcWIUsnaPddau6v6Ef2jR3ntH2Ya-VVvWLZ0RkGjwWRrmE-aEihu66CMeFw0rFiaGGXJP8uHFIOHfA_JrTfF0Xg2CWY-mrVwMolnsWM49oVuyrfrfPZazci4oDXIaAsKw"/>
          </div>
          <div className="md:col-span-2 rounded-[2rem] overflow-hidden group relative h-[300px] shadow-lg">
            <img alt="Active" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNAEXsCsJ83ihY-xDNnNDEWEinSIl59l-z_woCkb4CLoUmZl7y8Hb8x1HrBMqR9SQzrk1w59hvFIp5JuBZiQH-y7-MrJlIJ963_J_eyoihFxJ5_6sn_Xn8UvbJTetEKBiAAKArVNMkkSgY3GWV-ozmncbHGVNKqyCBeIYtm6aJe85a_uJo5R_G4Xh0p1N9iOTzysDSN8jTy-q8eHZBDCG2EeeIupZiJpDqajf30Yk6NTP6340I3YOWpY6m2P0z2qTEd2LGueKZwZzV"/>
             <div className="absolute inset-0 bg-gradient-to-t from-[#002559]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
               <h3 className="text-white font-['Plus_Jakarta_Sans'] text-2xl font-bold">Urban Rhythm</h3>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}