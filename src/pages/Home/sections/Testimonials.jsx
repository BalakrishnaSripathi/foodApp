export default function Testimonials() {
  return (
    <section className="p-5 sm:p-8 md:p-10">
      
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6">
        What Our Customers Say
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {[1, 2, 3].map((_, i) => (
          <div
            key={i}
            className="p-4 sm:p-5 shadow rounded-xl hover:shadow-lg transition"
          >
            <p className="text-sm sm:text-base text-gray-600">
              "Amazing food and fast delivery!"
            </p>

            <h4 className="mt-3 font-semibold text-base sm:text-lg">
              Customer {i + 1}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
}