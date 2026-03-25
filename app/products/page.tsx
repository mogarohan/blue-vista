import React from 'react';

export default function Products() {
  const products = [
    { id: 1, name: "Azure Sparkle", price: "$4.50", desc: "Crisp, effervescent mineral water.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCRndH9MDNvqRoCsLe9TMRWvRdq6Wc00BnmFrRWsULj-MDPoiAYiW3SjdlNPXNcDxqudDbOzfXwswccsXXxaavl1HwjMlqeWqs2cfKvml0irANIpTR2zbvDyOfA0r-JDGpoX9JABb7eYw2NvpaInsHB16wPALtlw6K8VZJ9xgj7FZYIY2vXqP_LXko568NmTDidxy2eUbPTlMDo75NdqBlw65ol4BR6hGBzbEhmFeOzB03ACiGotHEUChtjSHS8SbiWDiOyB7gt2Ab", tag: "New" },
    { id: 2, name: "Horizon Still", price: "$3.75", desc: "Smooth, triple-filtered mountain spring.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB18FSb3YlS0TrAhTij1v-9o4YW_hpOYV89nJbHYBSgqW7ZE4LQi146ZLbntzRfZNua1vR8-XBgGhiGTVqiomfFwVOYODIAyJ9NRXKReQNllZ6AMY4hU-VlCNAeR9iLn1qM_pHFHxFUsLuJoOdSb1M7xveCHFZLfaas38YZ4jsAUDOVw7BPzAeIVKlosc5I5owGXNZi1nEAk7Bh5IjmXca_ZfTdwamEXB_QBlvZXW7ZXDyiThiRzhjs7K2ub1IpWPTq3gRD6a7asy5J", tag: "" },
    { id: 3, name: "Vista Volt", price: "$5.25", desc: "Natural green coffee caffeine.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCH0GKX9OZtyF49mCc55d7gDaQnRy48aTaDm3MEaH44lrZ8jQ6PW0sFlhN_lFcAL42-6j4olnNwshP5wRrrVyqTsCF1BzuiMgSvsrT5C5LljNZLP0SiZCK-a5fps1LbK3YiMBHfPKGwEeXdkHZb6UFSkwLf3GkpLDl95_4yEd_GaMs3YBeBoRruG70SvGiolpxnnuaufyiQcxmoK_TifAcgUKqkAbxA4OkL9frzuLFwqmySvAg28ghaNjyveu4MAAYfWasJhHYPrjn8", tag: "Popular" },
    { id: 4, name: "Cloud Citrus", price: "$4.20", desc: "Sun-ripened lemons & lime.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVNy09I1V963fOb6UrZylnm_d8XkEim-iea1zebaQcG7oO-pQdsvUOrhu4c-ZhEgJP7hZUxyS3egXVfPkwaVMc8nHuI7EI9-JbQfHkyPoLjpoSeZ0Y-rDWrLXIsz9dolrCTO1qeEQgHHvrawdHYrU7Vh4FZtqh-XShKx0kYkhJrQbstIUcfMuXMpDTbyqwjFK6VFaunIEf-4g6yyeWZEFEqpfAnhCdiGDaTVtlROrPJKge23oU9ttjoZqaYu7X36DkjsoNSg5lvgKH", tag: "" },
    { id: 5, name: "Twilight Tonic", price: "$6.00", desc: "Crafted with quinine & orange zest.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxDMpBWzOMBaI4puBqZDb8V6rHqaYJjXJde4fDknF4WHHmrlzDWDu2C2olY8PNLWiIh98oCUjE4s4JhqoAHm2eu0WUNTo07RkYT5OsbGvknDc9sdo9bwfmFlZ2ZqQgOStLWwP8-3r8Hu4-QC4nZ0meZPvza61kwG_efmxHRs1v3mLvkoCu63P5b7CYtwpX1DsPWMGbmh2GxqmJ_tXLg3v8wOP4_3mUqSljBYRZM5y-V6odhC77C0iwWo9pfFsvInln2Y9LJ9KDCzET", tag: "Premium" },
    { id: 6, name: "Sapphire Hydrate", price: "$4.00", desc: "Ultra-premium artisan water.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTV1QrV4yjm2xdPNBIXVknjB7w-VaWqIptgm4rs4X9Owdasi-ImCNKNAa3eLtqsUvEyiKMJJJQwCSYaHeD8GB8ciOJzwX3VDVBVH2jbNjy07n03ZaW-dxeQIbQ5ZB9bmYtwUf42FI6F4pzcG47PzezfIxZRF8JD42gHzN6WyS-7sasa5ksYv9d98sRuhpFiM8UUA2iNhbQ224LZKSteWiGi9FPGyvGLAQ3kZDurkiGClsvkMQ2CdxIRRC2iYOu9-0gzKyEvMbl7lcg", tag: "" },
  ];

  return (
    <main className="pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-8 mb-24">
        <div className="relative overflow-hidden rounded-[3rem] bg-[#002559] p-16 md:p-24 text-center">
          <span className="font-['Space_Grotesk'] text-[#b0ddfd] tracking-widest uppercase mb-4 block font-bold">The Catalog</span>
          <h1 className="font-['Plus_Jakarta_Sans'] text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">Elevate Your Refreshment</h1>
          <p className="text-blue-200 text-lg md:text-xl max-w-2xl mx-auto font-['Inter']">Discover our premium collection of meticulously crafted beverages.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {products.map((item) => (
          <div key={item.id} className="group flex flex-col bg-white rounded-3xl p-6 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-[#e1e2e9]">
            <div className="bg-[#f2f3fa] rounded-2xl overflow-hidden mb-6 relative aspect-square flex items-center justify-center p-8">
              <img className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" src={item.img} alt={item.name} />
              {item.tag && (
                <span className="absolute top-4 right-4 bg-[#002559] text-white px-4 py-1.5 rounded-full font-['Space_Grotesk'] text-xs font-bold uppercase tracking-wider shadow-md">
                  {item.tag}
                </span>
              )}
            </div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#002559]">{item.name}</h3>
              <span className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#002559] bg-[#b0ddfd]/30 px-3 py-1 rounded-lg">{item.price}</span>
            </div>
            <p className="text-[#434751] font-['Inter'] leading-relaxed mb-8">{item.desc}</p>
            <button className="mt-auto w-full py-4 rounded-xl border-2 border-[#002559] text-[#002559] font-['Plus_Jakarta_Sans'] font-bold hover:bg-[#002559] hover:text-white transition-colors flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-sm">shopping_bag</span> Add to Cart
            </button>
          </div>
        ))}
      </section>
    </main>
  );
}