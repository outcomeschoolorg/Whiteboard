import { Link } from 'react-router-dom';
import logo from '../assets/logoo.svg';
import { Plus } from 'lucide-react';



const Footer = () => {
  return (
    <>
      <div className="bg-black">
        <div className="container mx-auto py-16 text-white px-16 lg:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 mx-auto items-center text-center justify-center">
            <div className="text-left">
              <div>
                <a href="/" className="flex items-center">
                  <img src={logo} alt="Logo" className="" />
                  <p className="font-bold text-[36px] ml-1">Outcome School</p>
                </a>
                <p className="font-normal text-[16px] lg:w-[461px] mt-5">
                  Welcome to Outcome School, where every lesson is a bridge to opportunity and every learner is empowered to build, innovate, and transform communities.
                </p>
              </div>

              <div className="mt-16">
                <p className="font-bold text-[20px] mb-3">Contact</p>
                <p className="font-normal text-[18px] mb-2">samson@outcomeschool.org</p>
              </div>
            </div>

            <div className="text-left">
              <div>
                <form className="form relative">
                  <button className="absolute left-2 -translate-y-1/2 top-1/2 p-1">
                    <svg
                      width="17"
                      height="16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      role="img"
                      aria-labelledby="search"
                      className="w-5 h-5 text-white"
                    >
                      <path
                        d="M7.667 12.667A5.333 5.333 0 107.667 2a5.333 5.333 0 000 10.667zM14.334 14l-2.9-2.9"
                        stroke="currentColor"
                        strokeWidth="1.333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </button>
                  <input
                    className="input w-full rounded-[10px] px-8 py-3 border-2 border-white focus:outline-none focus:border-white placeholder-white transition-all duration-300 shadow-md bg-transparent"
                    placeholder="Search..."
                    type="text"
                  />
                </form>
              </div>

              <div className="mt-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto items-center text-center justify-center">
                  <div>
                    <hr className="border border-white mb-4" />
                    <p className="flex justify-between">
                      Our Courses <Plus />
                    </p>
                  </div>
                  <div>
                    <hr className="border border-white mb-4" />
                    <p className="flex justify-between">
                      Become a Volunteer <Plus />
                    </p>
                  </div>
                  <div>
                    <hr className="border border-white mb-4" />
                    <p className="flex justify-between">
                      About Us <Plus />
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto items-center text-center justify-center mt-6 lg:mt-14">
                  <div>
                    <hr className="border border-white mb-4" />
                    <p className="flex justify-between">
                      Career Support <Plus />
                    </p>
                  </div>
                  <div>
                    <hr className="border border-white mb-4" />
                    <p className="flex justify-between">
                      Support Us <Plus />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <hr className="border border-white mt-10 mb-10" />
          <div className="flex flex-col lg:flex-row justify-between">
            <div className="flex space-x-4">
              <Link to="https://www.facebook.com/profile.php?id=61565641599980&mibextid=LQQJ4d">
                <i className="fa-brands fa-facebook text-[30px]"></i>
              </Link>

              <Link to="https://x.com/yieldlandai">
                <i className="fa-brands fa-square-x-twitter text-[30px]"></i>
              </Link>

              <Link to="https://www.tiktok.com/@yieldland.ai?_t=8q3KSeKobn8&_r=1">
                <i className="fa-brands fa-tiktok text-[30px]"></i>
              </Link>

              <Link to="https://www.instagram.com/yieldland.ai?igsh=OGQ5ZDc2ODk2ZA%3D%3D&utm_source=qr">
                <i className="fa-brands fa-square-instagram text-[30px]"></i>
              </Link>

              <Link to="https://www.linkedin.com/company/yieldland/">
                <i className="fa-brands fa-linkedin text-[30px]"></i>
              </Link>
            </div>
            <p className="text-[#8B8B8B] font-medium text-[18px] mt-5 lg:mt-0">
              2025 Outcome Schools. All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;