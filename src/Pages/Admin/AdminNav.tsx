import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import logo from "../../assets/logo.png";
import { selectAdmin } from "../../selectors";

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
  const isAdmin = useSelector(selectAdmin).role === "admin";
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [dropdown, setDropdown] = useState(null);


  const toggleMenu = () => setIsOpen((prev) => !prev);
  const toggleDropdown = (menu:any) => setDropdown(dropdown === menu ? null : menu);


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
          
           <div className="relative">
            <button
              onClick={() => toggleDropdown("resources")}
              className="text-white focus:outline-none  font-semibold"
            >
              Resources ▾
            </button>
            {dropdown === "resources" && (
              <div className="absolute left-0 mt-2 bg-white text-black rounded-md shadow-lg w-40">
                <Link to="/admin/admin-blog" className="block px-4 py-2 bg-white hover:bg-gray-200">
                  Blog
                </Link>
                <Link to="/admin/admin-event" className="block px-4 py-2 hover:bg-gray-200">
                  Event
                </Link>
              </div>
            )}
          </div>

           <div className="relative">
            <button
              onClick={() => toggleDropdown("users")}
              className="text-white focus:outline-none  font-semibold"
            >
              User ▾
            </button>
            {dropdown === "users" && (
              <div className="absolute left-0 mt-2 bg-white text-black rounded-md shadow-lg w-40">
                <Link to="/admin/admin-students" className="block px-4 py-2 bg-white hover:bg-gray-200">
                  Students
                </Link>
                <Link to="/admin/admin-instructors" className="block px-4 py-2 hover:bg-gray-200">
                  Instructors
                </Link>
                {isAdmin && (
                  <Link to="/admin/management" className="block px-4 py-2 hover:bg-gray-200">
                    Management
                  </Link>
                )}
                <Link to="/admin/volunteers" className="block px-4 py-2 hover:bg-gray-200">
                  Volunteers
                </Link>
                <Link to="/admin/career-quiz" className="block px-4 py-2 hover:bg-gray-200">
                  Career Quiz
                </Link>
                <Link to="/admin/contact" className="block px-4 py-2 hover:bg-gray-200">
                  Contact
                </Link>
              </div>
            )}
          </div>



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
         
          <div className="relative">
            <button
              onClick={() => toggleDropdown("resources")}
              className="text-white focus:outline-none ml-6 mt-2  font-semibold"
            >
              Resources ▾
            </button>
            {dropdown === "resources" && (
              <div className="absolute ml-5 mt-2 bg-white text-black rounded-md shadow-lg w-40">
                <Link to="/admin/admin-blog" className="block px-4 py-2 hover:bg-gray-700 hover:text-white">
                  Blog
                </Link>
                <Link to="/admin/admin-event" className="block px-4 py-2 hover:bg-gray-700 hover:text-white">
                  Event
                </Link>

              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => toggleDropdown("users")}
              className="text-white focus:outline-none ml-6 mt-4 font-semibold"
            >
              Users ▾
            </button>
            {dropdown === "users" && (
              <div className="absolute ml-5 mt-5 bg-white text-black rounded-md shadow-lg w-40">
                <Link to="/admin/admin-students" className="block px-4 py-2 hover:bg-gray-700 hover:text-white">
                  Students
                </Link>
                <Link to="/admin/admin-instructors" className="block px-4 py-2 hover:bg-gray-700 hover:text-white">
                  Instructor
                </Link>
                {isAdmin && (
                  <Link to="/admin/management" className="block px-4 py-2 hover:bg-gray-700 hover:text-white">
                    Management
                  </Link>
                )}
                <Link to="/admin/volunteers" className="block px-4 py-2 hover:bg-gray-700 hover:text-white">
                  Volunteers
                </Link>
                <Link to="/admin/career-quiz" className="block px-4 py-2 hover:bg-gray-700 hover:text-white">
                  Career Quiz
                </Link>
                <Link to="/admin/contact" className="block px-4 py-2 hover:bg-gray-700 hover:text-white">
                  Contact
                </Link>

              </div>
            )}
          </div>


          <p
            onClick={handleLogOut}
            className="block px-6 py-4 hover:bg-gray-700 cursor-pointer"
          >
            Logout
          </p>
        </div>
      )}
    </nav>
  );
};

export default AdminNav;