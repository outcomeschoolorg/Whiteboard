import { Link } from "react-router-dom"
import Nav from "../Component/Nav"


const Home = () => {
  return (
    <>

      <Nav />


<div className=" mx-auto items-center justify-center  ">
  <div className="w-full mx-auto max-w-4xl  px-6 text-center mt-[10em]">
   
    <p className="text-xl md:text-3xl font-bold mb-12 text-gray-700 uppercase">
      The unified hub for Outcome School instructors and students.
    </p>

    <div className="w-[50%] mx-auto">
      <Link to="/login">
        <div className="bg-[#5126BF] hover:bg-[#401a9f] transition-colors rounded-md py-8 px-0 text-2xl uppercase font-bold text-white cursor-pointer shadow-lg">
          Start Onboarding
        </div>
      </Link>
    </div>
  </div>
</div>



    </>
  )
}

export default Home
