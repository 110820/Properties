import PropertyCard from "./PropertyCard";
import house1 from "../assets/images/house1.jpg";
import house2 from "../assets/images/house2.jpg";
import house3 from "../assets/images/house3.jpg";

const properties = [
  { id: 1, title: "Luxury Villa", price: "₹1.2 Cr", image: house1 },
  { id: 2, title: "Modern Apartment", price: "₹65 Lakh", image: house2 },
  { id: 3, title: "Family Home", price: "₹85 Lakh", image: house3 },
];

const FeaturedProperties = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        <h2 className="text-3xl font-bold text-center mb-12">
          Featured Properties
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedProperties;
