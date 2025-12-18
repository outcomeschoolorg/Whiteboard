import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

// Import MouseEvent as a TYPE ONLY
import type { MouseEvent } from "react";

interface User {
  fName: string;
  // add other fields if needed
}

interface AdminNavProps {
  user?: User | null;
}

const AdminNav: React.FC<AdminNavProps> = ({ user }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const handleLogOut = (e: MouseEvent<HTMLParagraphElement>) => {
    e.preventDefault();
    localStorage.removeItem("token");
    navigate("/", { replace: true });
  };

  return (
    <nav className="shadow-md w-full z-50 text-white bg-gray-900">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="Logo" className="w-24 rounded-full" />
        </Link>

        <p className="text-3xl font-bold uppercase">
          Mr {user?.fName || "Admin"}
        </p>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/admin/management" className="hover:text-gray-300 transition">
            Management
          </Link>
          <Link to="/admin/admin-blog" className="hover:text-gray-300 transition">
            Blog
          </Link>
          <Link to="/admin/admin-event" className="hover:text-gray-300 transition">
            Event
          </Link>

          

          <p
            onClick={handleLogOut}
            className="cursor-pointer hover:text-gray-300 transition px-4"
          >
            Logout
          </p>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700">
          <Link to="/admin/management" className="block px-6 py-4 hover:bg-gray-700" onClick={() => setIsOpen(false)}>
            Management
          </Link>
          <Link to="/admin/admin-blog" className="block px-6 py-4 hover:bg-gray-700" onClick={() => setIsOpen(false)}>
            Blog
          </Link>
          <Link to="/admin/admin-event" className="block px-6 py-4 hover:bg-gray-700" onClick={() => setIsOpen(false)}>
            Event
          </Link>
          <p
            onClick={handleLogOut}
            className="block px-6 py-4 text-red-400 hover:bg-red-900 cursor-pointer"
          >
            Logout
          </p>
        </div>
      )}
    </nav>
  );
};

export default AdminNav;