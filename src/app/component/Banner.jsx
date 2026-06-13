const Banner = () => {
  return (
    <section className="min-h-[85vh] flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white px-4">
      <div className="max-w-5xl mx-auto text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-white/20 bg-white/10 backdrop-blur-md rounded-full px-5 py-2 mb-8">
          <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
          <p className="text-sm font-medium">
            50,000+ <span className="text-gray-300">new jobs this month</span>
          </p>
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Find Your
          <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Dream Job Today
          </span>
        </h1>

        {/* Description */}
        <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
          HireLoop connects top talent with world-class companies.
          Browse thousands of curated opportunities and land your next
          role faster than ever before.
        </p>

        {/* Search Box */}
        <div className="mt-10 max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-3 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl">
            <input
              type="search"
              placeholder="Job title, keyword, or company"
              className="flex-1 bg-transparent px-4 py-3 outline-none text-white placeholder:text-gray-400"
            />

            <button className="bg-blue-600 hover:bg-blue-700 transition-all px-8 py-3 rounded-xl font-semibold">
              Search Jobs
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-14 max-w-2xl mx-auto">
          <div>
            <h3 className="text-3xl font-bold">50K+</h3>
            <p className="text-gray-400 mt-1">Open Jobs</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">10K+</h3>
            <p className="text-gray-400 mt-1">Companies</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">95%</h3>
            <p className="text-gray-400 mt-1">Success Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;