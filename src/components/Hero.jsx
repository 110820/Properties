import heroImg from "../assets/images/hero2.jpg";


const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105 animate-zoomSlow"
        style={{ backgroundImage: `url(${heroImg})` }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 text-white">
        
        <h1 className="text-4xl md:text-6xl font-bold mb-6
          opacity-0 translate-y-6
          animate-fadeUp">
          Find Your <span className="text-blue-400">Perfect Home</span>
        </h1>

        <p
          className="max-w-xl mb-8 text-gray-200
          opacity-0 translate-y-6
          animate-fadeUp delay-200"
        >
          Buy, rent or invest in premium properties across top locations.
        </p>

        <div
          className="opacity-0 translate-y-6
          animate-fadeUp delay-400"
        >
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
