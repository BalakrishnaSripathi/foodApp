export default function CTA() {
  return (
    <section className="p-8 sm:p-12 md:p-20 bg-[#FAFAF8] text-[#1A1A1A] text-center relative overflow-hidden border-t border-black/[0.04]">
      
      {/* BRAND GLOW AMBIENT HIGHLIGHTS */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-[#FFC857]/15 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-[#FF6B35]/10 blur-[90px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1A1A1A]">
          Ready to Order?
        </h2>

        {/* Premium Rounded Button */}
        <button className="mt-6 sm:mt-8 px-8 sm:px-10 py-3.5 sm:py-4 text-base sm:text-lg font-bold bg-[#FF6B35] text-white rounded-full hover:bg-[#e65b28] shadow-[0_15px_40px_rgba(255,107,53,0.25)] hover:-translate-y-0.5 transition-all duration-300">
          Get Started
        </button>
      </div>
      
    </section>
  );
}