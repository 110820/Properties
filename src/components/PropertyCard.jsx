const PropertyCard = ({ property }) => {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden transition-transform duration-500">

      <img
        src={property.image}
        alt={property.title}
        className="h-52 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-semibold mb-2">
          {property.title}
        </h3>

        <p className="text-blue-600 font-bold">
          {property.price}
        </p>

        <button className="mt-4 w-full border border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-600 hover:text-white">
          View Details
        </button>
      </div>

    </div>
  );
};

export default PropertyCard;
