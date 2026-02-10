import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import house1 from "../assets/images/house1.jpg";

const PropertyDetails = () => {
  const { id } = useParams();

  return (
    <>
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">

          <img
            src={house1}
            alt="Property"
            className="rounded-xl"
          />

          <div>
            <h1 className="text-3xl font-bold mb-4">
              Luxury Apartment
            </h1>

            <p className="text-blue-600 text-2xl font-semibold mb-4">
              ₹90 Lakh
            </p>

            <p className="text-gray-600 mb-6">
              Spacious 3 BHK apartment with modern amenities, located in prime area.
            </p>

            <ul className="space-y-2 text-gray-700">
              <li>📐 Area: 1800 sq.ft</li>
              <li>🛏 Bedrooms: 3</li>
              <li>🚿 Bathrooms: 3</li>
              <li>🚗 Parking: Yes</li>
            </ul>

            <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Contact Agent
            </button>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default PropertyDetails;
