


import { Link } from "react-router-dom"
import NavBar from "../Component/NavBar"

const DashBoard = () => {
  return (
    <>
      <NavBar/>
        <div className="container mx-auto w-[80%] py-20">

          <p className="text-center text-[30px] font-semibold mb-5">
            The unified hub for Outcome School instructors and students.
          </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">

                <Link to="/student">
                <div className="bg-[#5126BF] rounded-[5px] text-[20px]  px-[13px] text-center py-[40px] text-[14px] font-semibold text-white">
            Start Onboarding - Student
            </div>
          </Link> 
                <Link to="/onboarding">
                <div className="bg-[#5126BF] rounded-[5px] text-[20px]  px-[13px] text-center py-[40px] text-[14px] font-semibold text-white">
            Start Onboarding – Instructors
            </div>
          </Link> 

</div>
</div>

    </>
  )
}

export default DashBoard
