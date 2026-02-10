const CTA = () => {
  return (
    <section className="py-24 bg-gradient-to-r from-blue-700 via-indigo-800 to-purple-800 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Find Your <span className="text-yellow-300">Dream Property</span>?
          </h2>

          <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto">
            Explore top listings, connect with verified agents, and book site visits easily.
          </p>

          <div className="fade-in delay-200">
            <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold px-10 py-4 rounded-xl hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-2xl text-lg">
              Explore Premium Properties
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
