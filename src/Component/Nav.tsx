import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from '../assets/logoo.svg';
// import { Link } from "react-router-dom";

const Nav: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
 
  const toggleMenu = () => setIsOpen((prev) => !prev);
 
  return (
    <nav className="shadow-md w-full z-50 bg-black py-4">
      <div className="container mx-auto px-6 text-white flex justify-between items-center">
        <a href="/" className="flex items-center">
          <img src={logo} alt="Logo" className=" " />
          <p className="font-bold text-[20px]  text-white ml-3">Outcome School</p>
        </a>

        {/* Desktop Menu */}
         <div className="hidden md:flex space-x-6  items-center relative">
          {/* <Link to="/dashboard" className="text-white">
           Dashboard
          </Link>  */}

          {/* <Link to="/student" className="text-white">
            Student
          </Link>   */}

          {/* <Link to="/login" className="bg-[#5126BF] rounded-[5px] px-[13px] py-[10px] text-[14px] font-semibold text-white">
            Logout
          </Link>   */}

        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={toggleMenu}>
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden shadow-md">
          {/* <Link to="/dashboard" className="block px-6 py-3 text-white ">
            Dashboard
          </Link> */}

          {/* <Link to="/student" className="block px-6 py-3 text-white ">
            Student
          </Link> */}

          {/* <Link to="/login" className="bg-[#5126BF] rounded-[5px] px-[13px] py-[10px] text-[14px] text-center font-semibold text-white block  py-3 ml-5 w-20">
            LogOut
          </Link> */}

        </div>
      )}
    </nav>
  );
};

export default Nav;
