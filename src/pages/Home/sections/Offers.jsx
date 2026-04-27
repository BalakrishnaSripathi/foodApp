export default function Offers() {
  return (
    <section className="p-6 sm:p-8 md:p-12 bg-orange-100 text-center">
      
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
        Get 20% Discount
      </h2>

      {/* Subtext */}
      <p className="mt-2 sm:mt-3 text-sm sm:text-base md:text-lg text-gray-700">
        On your first order
      </p>

      {/* Button */}
      <button className="mt-4 sm:mt-6 px-5 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 text-sm sm:text-base bg-black text-white rounded-lg hover:bg-gray-800 transition">
        Order Now
      </button>

    </section>
  );
}