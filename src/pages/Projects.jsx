import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const projects = [
  {
    title: "Skyline Residency",
    location: "Mumbai, India",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
  },
  {
    title: "Blue Horizon Towers",
    location: "Pune, India",
    status: "Ongoing",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
  },
  {
    title: "Elite Business Park",
    location: "Nagpur, India",
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
  },
];

const statusColor = {
  Completed: "bg-green-500",
  Ongoing: "bg-yellow-500",
  Upcoming: "bg-[#1E88E5]",
};

const Projects = () => {
  return (
    <>
      <Navbar />

      {/* Page Section */}
      <section className="pt-32 pb-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Our Projects
            </h1>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Explore our successfully delivered and upcoming real estate
              developments.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border border-blue-100"
              >
                {/* Image */}
                <div className="relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition duration-300"
                  />

                  {/* Status Badge */}
                  <span
                    className={`absolute top-4 right-4 text-white text-xs px-3 py-1 rounded-full shadow ${statusColor[project.status]}`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mt-1">
                    📍 {project.location}
                  </p>

                  {/* Divider */}
                  <div className="w-12 h-1 bg-[#1E88E5] my-4 rounded-full" />

                  {/* Button */}
                  <button className="px-6 py-2 rounded-full bg-[#1E88E5] text-white hover:bg-blue-700 transition shadow-md">
                    View Details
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

export default Projects;
