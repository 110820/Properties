const Filters = ({
  search,
  setSearch,
  location,
  setLocation,
  type,
  setType,
  price,
  setPrice,
}) => {
  return (
    <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl">


      {/* Search */}
      <input
        type="text"
        placeholder="Search property..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-3 rounded"
      />

      {/* Location */}
      <select
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="border p-3 rounded"
      >
        <option value="">All Locations</option>
        <option>Mumbai</option>
        <option>Pune</option>
        <option>Bangalore</option>
      </select>

      {/* Type */}
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border p-3 rounded"
      >
        <option value="">All Types</option>
        <option>Apartment</option>
        <option>Villa</option>
        <option>Commercial</option>
      </select>

      {/* Price */}
      <select
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="border p-3 rounded"
      >
        <option value="">Any Price</option>
        <option value="10000000">Below ₹1 Cr</option>
        <option value="20000000">Below ₹2 Cr</option>
      </select>

      {/* Reset */}
      <button
        onClick={() => {
          setSearch("");
          setLocation("");
          setType("");
          setPrice("");
        }}
        className="bg-gray-200 rounded hover:bg-gray-300"
      >
        Reset
      </button>
    </div>
  );
};

export default Filters;
