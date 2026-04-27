export default function CTA() {
  return (
    <section className="p-6 sm:p-8 md:p-12 bg-black text-white text-center">
      
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
        Ready to Order?
      </h2>

      {/* Button */}
      <button className="mt-4 sm:mt-6 px-5 sm:px-6 md:px-8 py-2 sm:py-2.5 text-sm sm:text-base md:text-lg bg-orange-500 rounded-lg hover:bg-orange-600 transition">
        Get Started
      </button>
      
    </section>
  );
}