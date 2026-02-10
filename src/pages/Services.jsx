import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Services = () => {
  return (
    <>
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <h1 className="text-4xl font-bold mb-10">
            Our Services
          </h1>

          <ul className="space-y-4 text-gray-600">
            <li>🏡 Property Buying & Selling</li>
            <li>🏢 Commercial Real Estate</li>
            <li>📑 Legal Assistance</li>
            <li>📊 Property Valuation</li>
            <li>💰 Home Loan Assistance</li>
          </ul>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Services;
