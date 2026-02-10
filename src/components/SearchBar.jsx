const SearchBar = () => {
  return (
    <div className="bg-white rounded-xl p-4 flex flex-col md:flex-row gap-4 text-gray-700">

      <input
        type="text"
        placeholder="Location"
        className="border p-3 rounded-lg w-full"
      />

      <select className="border p-3 rounded-lg w-full">
        <option>Property Type</option>
        <option>Apartment</option>
        <option>Villa</option>
        <option>Plot</option>
      </select>

      <select className="border p-3 rounded-lg w-full">
        <option>Budget</option>
        <option>₹10L - ₹30L</option>
        <option>₹30L - ₹1Cr</option>
        <option>₹1Cr+</option>
      </select>

      <button className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700">
        Search
      </button>
    </div>
  );
};

export default SearchBar;
