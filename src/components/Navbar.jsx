import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link to="/" className="text-2xl font-bold text-blue-600">
          Dream<span className="text-gray-900">Homes</span>
        </Link>

        <ul className="hidden md:flex gap-8 font-medium text-gray-700">
          <li><Link to="/" className="hover:text-blue-600">Home</Link></li>
          <li><Link to="/about" className="hover:text-blue-600">About</Link></li>
          <li><Link to="/properties" className="hover:text-blue-600">Properties</Link></li>
           <li><Link to="/projects" className="hover:text-blue-600">Projects</Link></li>
          <li><Link to="/agents" className="hover:text-blue-600">Agents</Link></li>
          
          <li><Link to="/contact" className="hover:text-blue-600">Contact</Link></li>
        </ul>

        <Link
          to="/contact"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Get in Touch
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
