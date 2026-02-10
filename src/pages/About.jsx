import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import aboutBg from "../assets/images/ab2.jpg";


const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />

      {/* Hero Section */}
      {/* Hero Section */}
<section className="relative pt-20 h-[28rem] flex items-center justify-center overflow-hidden">
  
  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-[2000ms]"
    style={{ backgroundImage: `url(${aboutBg})` }}
  />

  {/* Blue Overlay */}
  {/* <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-indigo-900/70" /> */}

  {/* Content */}
  <div className="relative z-10 text-center text-white px-6 fade-in">
    <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
      About DreamHomes
    </h1>
    <p className="text-xl text-blue-100 max-w-2xl mx-auto fade-in delay-200">
      Your trusted partner in finding the perfect property
    </p>
  </div>

</section>



      {/* Main Content */}
      <div className="px-6 py-16 max-w-7xl mx-auto">

        {/* Company Story */}
        <section className="mb-20 fade-in">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in 2010, DreamHomes has been revolutionizing the real estate industry with innovation and trust.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our mission is to make property transactions seamless, transparent, and stress-free.
              </p>
              <p className="text-gray-600 leading-relaxed">
                With 15+ years of experience, we serve clients across India.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-100 text-center hover-lift">
              <div className="text-5xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-gray-700 font-medium">Years of Excellence</div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-20 fade-in">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Transparency",
                text: "Clear communication and honest dealings.",
              },
              {
                title: "Integrity",
                text: "Built on ethics, trust, and responsibility.",
              },
              {
                title: "Excellence",
                text: "Premium service and unmatched quality.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md text-center hover-lift"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="w-8 h-8 bg-blue-600 rounded-full"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20 fade-in">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
            Meet Our Leadership
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Rahul Sharma", role: "Founder & CEO" },
              { name: "Priya Patel", role: "Chief Operations Officer" },
              { name: "Amit Kumar", role: "Head of Technology" },
            ].map((member, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md text-center hover-lift"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full mx-auto mb-6"></div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm">
                  Driving innovation and excellence
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-12 fade-in">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              ["50K+", "Properties Listed"],
              ["45K+", "Happy Clients"],
              ["150+", "Cities Covered"],
              ["200+", "Expert Agents"],
            ].map(([num, label], i) => (
              <div
                key={i}
                className="transition-transform duration-500 hover:scale-110"
              >
                <div className="text-4xl font-bold mb-2">{num}</div>
                <div className="text-blue-100">{label}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default About;
