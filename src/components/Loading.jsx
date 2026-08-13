function Loading({ message = "Loading..." }) {
  return (
    <div className="min-h-[50vh] flex items-center justify-center px-6">
      <div className="text-center">

        {/* Spinner */}
        <div className="relative w-16 h-16 mx-auto">

          <div className="absolute inset-0 rounded-full border-4 border-blue-100"></div>

          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 animate-spin"></div>

        </div>

        {/* Message */}
        <h2 className="text-lg font-semibold text-gray-900 mt-6">
          {message}
        </h2>

        <p className="text-sm text-gray-500 mt-2">
          Please wait a moment...
        </p>

      </div>
    </div>
  );
}

export default Loading;