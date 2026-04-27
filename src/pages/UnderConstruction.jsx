export default function UnderConstruction() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-gray-50">
      
      {/* Icon */}
      <div className="text-5xl mb-4">🚧</div>

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
        Page Under Construction
      </h1>

      {/* Message */}
      <p className="mt-3 text-gray-600 text-sm sm:text-base max-w-md">
        We're working hard to bring this page to you. Stay tuned!
      </p>

      {/* Button */}
      <button
        onClick={() => window.history.back()}
        className="mt-6 px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
      >
        Go Back
      </button>

    </div>
  );
}