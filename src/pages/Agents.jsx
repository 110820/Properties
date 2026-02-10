import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import rahul from "../assets/images/ag1.jpg";
import neha from "../assets/images/ag2.jpg";
import amit from "../assets/images/ag3.jpg";


const agents = [
  {
    name: "Rahul Sharma",
    role: "Senior Agent",
    image: rahul,
  },
  {
    name: "Neha Verma",
    role: "Property Consultant",
    image: neha,
  },
  {
    name: "Amit Patel",
    role: "Commercial Specialist",
    image: amit,
  },
];

const Agents = () => {
  return (
    <>
      <Navbar />

      {/* Page Section */}
      <section className="pt-32 pb-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-400">
              Our Trusted Agents
            </h1>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Dedicated professionals delivering excellence in real estate
              services.
            </p>
          </div>

          {/* Agents Grid */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
            {agents.map((agent, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-blue-100"
              >
                {/* Image */}
                <div className="relative">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-64 object-cover object-top rounded-t-2xl"
                  />

                  {/* Badge */}
                  <span className="absolute top-4 right-4 bg-[#1E88E5] text-white text-xs px-3 py-1 rounded-full shadow">
                    Verified
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {agent.name}
                  </h3>
                  <p className="text-[#1E88E5] font-medium mt-1">
                    {agent.role}
                  </p>

                  {/* Divider */}
                  <div className="w-12 h-1 bg-[#1E88E5] mx-auto my-4 rounded-full" />

                  {/* Button */}
                  <button className="mt-3 px-6 py-2 rounded-full bg-[#1E88E5] text-white hover:bg-blue-700 transition shadow-md">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Agents;
