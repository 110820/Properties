const WhyChooseUs = () => {
  return (
    <section className="py-20">
      <div className="px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Why Choose <span className="text-blue-600">DreamHomes</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide the best real estate services with trust and transparency
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="bg-gradient-to-br from-white to-gray-50 p-8 border border-gray-200 rounded-2xl text-center transition-all duration-300 hover-lift group">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-100 transition-colors duration-300">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            </div>
            <h3 className="font-bold text-xl mb-3 text-gray-800 group-hover:text-blue-600 transition-colors duration-300">Trusted Agents</h3>
            <p className="text-gray-600">Verified & experienced professionals</p>
          </div>

          <div className="bg-gradient-to-br from-white to-gray-50 p-8 border border-gray-200 rounded-2xl text-center transition-all duration-300 hover-lift group">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-100 transition-colors duration-300">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            </div>
            <h3 className="font-bold text-xl mb-3 text-gray-800 group-hover:text-blue-600 transition-colors duration-300">Best Prices</h3>
            <p className="text-gray-600">Transparent pricing, no hidden costs</p>
          </div>

          <div className="bg-gradient-to-br from-white to-gray-50 p-8 border border-gray-200 rounded-2xl text-center transition-all duration-300 hover-lift group">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-100 transition-colors duration-300">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            </div>
            <h3 className="font-bold text-xl mb-3 text-gray-800 group-hover:text-blue-600 transition-colors duration-300">24/7 Support</h3>
            <p className="text-gray-600">We are here anytime you need</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;