import { MapPin } from "lucide-react";

const ListingCard = ({ item }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow hover:shadow-xl transition">

      <img
        src={item.image}
        alt={item.title}
        className="h-56 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="font-semibold text-xl mb-2">
          {item.title}
        </h3>

        <p className="flex items-center text-gray-500 text-sm mb-2">
          <MapPin className="w-4 h-4 mr-1" />
          {item.location}
        </p>

        <p className="text-blue-600 font-bold text-lg">
          {item.price}
        </p>

        <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          View Details
        </button>
      </div>

    </div>
  );
};

export default ListingCard;
