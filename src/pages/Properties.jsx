import { useState } from 'react';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PropertyCard from "../components/PropertyCard";
import { Search, Filter, MapPin, Building2, Home, Warehouse } from 'lucide-react';
import house1 from "../assets/images/house1.jpg";
import house2 from "../assets/images/house2.jpg";
import house3 from "../assets/images/house3.jpg";

const properties = [
  {
    id: 1,
    title: "Luxury 3 BHK Apartment",
    location: "Mumbai, Maharashtra",
    price: "₹95 Lakh",
    type: "Apartment",
    bedrooms: 3,
    bathrooms: 2,
    area: "1,200 sq ft",
    image: house1,
    featured: true,
    rating: 4.8
  },
  {
    id: 2,
    title: "Modern Villa with Pool",
    location: "Pune, Maharashtra",
    price: "₹1.6 Cr",
    type: "Villa",
    bedrooms: 4,
    bathrooms: 3,
    area: "2,500 sq ft",
    image: house2,
    featured: true,
    rating: 4.9
  },
  {
    id: 3,
    title: "Commercial Office Space",
    location: "Bangalore, Karnataka",
    price: "₹2.4 Cr",
    type: "Commercial",
    bedrooms: 0,
    bathrooms: 2,
    area: "3,000 sq ft",
    image: house3,
    featured: false,
    rating: 4.7
  },
  {
    id: 4,
    title: "2 BHK Luxury Apartment",
    location: "Delhi, NCR",
    price: "₹75 Lakh",
    type: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: "900 sq ft",
    image: house1,
    featured: false,
    rating: 4.6
  },
  {
    id: 5,
    title: "Spacious Family Home",
    location: "Chennai, Tamil Nadu",
    price: "₹1.2 Cr",
    type: "House",
    bedrooms: 3,
    bathrooms: 2,
    area: "1,800 sq ft",
    image: house2,
    featured: false,
    rating: 4.5
  },
  {
    id: 6,
    title: "Premium Office Complex",
    location: "Hyderabad, Telangana",
    price: "₹3.8 Cr",
    type: "Commercial",
    bedrooms: 0,
    bathrooms: 4,
    area: "5,000 sq ft",
    image: house3,
    featured: true,
    rating: 4.8
  }
];

const propertyTypes = [
  { id: 'all', name: 'All Properties', icon: Building2 },
  { id: 'apartment', name: 'Apartments', icon: Home },
  { id: 'villa', name: 'Villas', icon: Building2 },
  { id: 'commercial', name: 'Commercial', icon: Warehouse }
];

const Properties = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProperties = properties
    .filter(property => {
      const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           property.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType === 'all' || property.type.toLowerCase() === selectedType;
      
      let matchesPrice = true;
      if (priceRange !== 'all') {
        const price = parseInt(property.price.replace(/[^\d]/g, ''));
        switch (priceRange) {
          case 'under-50':
            matchesPrice = price < 50;
            break;
          case '50-100':
            matchesPrice = price >= 50 && price <= 100;
            break;
          case '100-200':
            matchesPrice = price > 100 && price <= 200;
            break;
          case 'above-200':
            matchesPrice = price > 200;
            break;
        }
      }
      
      return matchesSearch && matchesType && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return parseInt(a.price.replace(/[^\d]/g, '')) - parseInt(b.price.replace(/[^\d]/g, ''));
        case 'price-high':
          return parseInt(b.price.replace(/[^\d]/g, '')) - parseInt(a.price.replace(/[^\d]/g, ''));
        case 'rating':
          return b.rating - a.rating;
        default:
          return b.featured - a.featured || b.rating - a.rating;
      }
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-20 h-96 flex items-center justify-center overflow-hidden">
  {/* Background color */}
  <div
    className="absolute inset-0"
    style={{ backgroundColor: "#64B5F6" }}
  ></div>

  {/* Dark overlay for contrast */}
  <div className="absolute inset-0 bg-black/20"></div>

  <div className="relative z-10 text-center text-white px-6 max-w-4xl">
    <h1 className="text-4xl md:text-5xl font-bold mb-6 fade-in">
      Find Your Perfect Property
    </h1>

    <p className="text-xl text-blue-50 mb-8 fade-in delay-200">
      Browse through our extensive collection of premium properties across India
    </p>

    {/* Search Bar */}
    <div className="bg-white rounded-2xl p-2 shadow-2xl max-w-2xl mx-auto fade-in delay-300">
      <div className="flex items-center">
        <div className="flex-1 flex items-center">
          <Search className="w-5 h-5 text-gray-400 ml-3" />
          <input
            type="text"
            placeholder="Search by location or property name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full py-4 px-4 bg-transparent border-0 focus:outline-none text-gray-700 placeholder-gray-500"
          />
        </div>
        <button className="bg-blue-700 text-white px-6 py-4 rounded-xl hover:bg-blue-800 transition-all duration-300 font-medium">
          Search
        </button>
      </div>
    </div>
  </div>
</section>


      <div className="px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <Filter className="w-5 h-5 mr-2 text-blue-600" />
                Filters
              </h3>
              
              {/* Property Type Filter */}
              <div className="mb-8">
                <h4 className="font-semibold text-gray-700 mb-4">Property Type</h4>
                <div className="space-y-2">
                  {propertyTypes.map(type => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.id}
                        onClick={() => setSelectedType(type.id)}
                        className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 flex items-center ${
                          selectedType === type.id
                            ? 'bg-blue-100 text-blue-700 border border-blue-200'
                            : 'hover:bg-gray-100 text-gray-600'
                        }`}
                      >
                        <Icon className="w-4 h-4 mr-3" />
                        {type.name}
                      </button>
                    );
                  })}
                </div>
              </div>
              
              {/* Price Range Filter */}
              <div className="mb-8">
                <h4 className="font-semibold text-gray-700 mb-4">Price Range</h4>
                <div className="space-y-2">
                  {[
                    { id: 'all', label: 'All Prices' },
                    { id: 'under-50', label: 'Under ₹50 Lakh' },
                    { id: '50-100', label: '₹50 Lakh - ₹1 Cr' },
                    { id: '100-200', label: '₹1 Cr - ₹2 Cr' },
                    { id: 'above-200', label: 'Above ₹2 Cr' }
                  ].map(range => (
                    <button
                      key={range.id}
                      onClick={() => setPriceRange(range.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                        priceRange === range.id
                          ? 'bg-blue-100 text-blue-700 border border-blue-200'
                          : 'hover:bg-gray-100 text-gray-600'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Sort By */}
              <div>
                <h4 className="font-semibold text-gray-700 mb-4">Sort By</h4>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="featured">Featured First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Properties Grid */}
          <div className="lg:w-3/4">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">
                {filteredProperties.length} Properties Found
              </h2>
              <div className="text-gray-600">
                Showing {selectedType === 'all' ? 'all' : selectedType} properties
              </div>
            </div>
            
            {filteredProperties.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center shadow-lg">
                <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No Properties Found</h3>
                <p className="text-gray-500">Try adjusting your filters or search terms</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            )}
            
            {/* Load More Button */}
            <div className="text-center mt-12">
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3.5 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg font-medium">
                Load More Properties
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Properties;