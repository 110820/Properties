import ListingCard from "./ListingCard";
import house1 from "../assets/images/house1.jpg";
import house2 from "../assets/images/house2.jpg";
import house3 from "../assets/images/house3.jpg";

const listings = [
  {
    id: 1,
    title: "3 BHK Luxury Apartment",
    location: "Mumbai",
    price: "₹95 Lakh",
    image: house1,
  },
  {
    id: 2,
    title: "Modern Villa",
    location: "Pune",
    price: "₹1.6 Cr",
    image: house2,
  },
  {
    id: 3,
    title: "Commercial Office Space",
    location: "Bangalore",
    price: "₹2.4 Cr",
    image: house3,
  },
];

const FeaturedListings = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-16 opacity-0 translate-y-6 animate-fadeUp">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Featured <span className="text-blue-600">Properties</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our handpicked selection of premium properties tailored to your lifestyle
          </p>
        </div>

        {/* Listings Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {listings.map((item, index) => (
            <div
              key={item.id}
              style={{ animationDelay: `${index * 150}ms` }}
              className="
                opacity-0 translate-y-6 animate-fadeUp
                transition-all duration-500 ease-out
                hover:-translate-y-3
              "
            >
              <div
                className="
                  rounded-2xl overflow-hidden
                  transition-all duration-500
                  hover:shadow-2xl
                  hover:ring-2 hover:ring-blue-300/40
                "
              >
                <ListingCard item={item} />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-16 opacity-0 translate-y-6 animate-fadeUp delay-300">
          <button
            className="
              bg-gradient-to-r from-blue-600 to-indigo-600
              text-white px-10 py-4 rounded-xl
              font-medium
              transition-all duration-300
              hover:from-blue-700 hover:to-indigo-700
              hover:-translate-y-1 hover:shadow-xl
              active:scale-95
            "
          >
            View All Properties
          </button>
        </div>

      </div>
    </section>
  );
};

export default FeaturedListings;
