function LoadingSkeleton() {
  return (
    <div className="animate-pulse bg-white rounded-3xl shadow-lg overflow-hidden">

      <div className="h-36 bg-gray-300"></div>

      <div className="p-6">

        <div className="h-6 w-3/4 bg-gray-300 rounded mb-5"></div>

        <div className="h-4 w-1/2 bg-gray-300 rounded mb-4"></div>

        <div className="h-4 w-full bg-gray-300 rounded mb-2"></div>

        <div className="h-4 w-5/6 bg-gray-300 rounded mb-6"></div>

        <div className="h-12 bg-gray-300 rounded-xl"></div>

      </div>

    </div>
  );
}

export default LoadingSkeleton;