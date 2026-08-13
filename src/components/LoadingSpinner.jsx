function LoadingSpinner({
  message = "Loading...",
  fullPage = false,
}) {
  return (
    <div
      className={
        fullPage
          ? "min-h-[60vh] flex items-center justify-center px-6"
          : "flex items-center justify-center py-12 px-6"
      }
    >
      <div className="text-center">

        <div className="w-12 h-12 mx-auto rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin"></div>

        <p className="text-gray-500 font-medium mt-4">
          {message}
        </p>

      </div>
    </div>
  );
}

export default LoadingSpinner;