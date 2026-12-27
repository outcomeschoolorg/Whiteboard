import { Link } from "react-router-dom"
import StudentWelcomeNav from "../StudentWelcomeNav"

const TOTAL_STEPS = 12;
const StepOne = () => {


  const currentStep = 1; // This is Step 2

  const progressPercentage = (currentStep / TOTAL_STEPS) * 100;
  return (
    <>

      <StudentWelcomeNav />

      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-12">
         <div className="mb-10">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium text-gray-600">
              Step {currentStep} of {TOTAL_STEPS}
            </span>
            <span className="text-sm font-medium text-indigo-600">
              {Math.round(progressPercentage)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-indigo-900 mb-8">
          Step 1: Start Student Onboarding (Welcome) 
        </h1>

    

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 ">
          Outcome School is more than an online learning platform — it is a movement dedicated to equipping underrepresented young people of color with life-changing technical and entrepreneurial skills.
        </p>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
          At Outcome School, education is not just about learning tools.<br />
          It’s about opening doors, building confidence, and creating pathways to opportunity.
        </p>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
          Our instructors are not just teachers.<br />
          They are mentors, guides, and catalysts of transformation who care deeply about your growth.
        </p>

        {/* What This Guide Helps With */}
        <div className="bg-indigo-50 rounded-xl p-8 mb-10">
          <p className="text-xl font-semibold text-indigo-900 mb-4">
            This onboarding guide exists to help you:
          </p>
          <ul className="list-disc list-inside text-lg text-gray-800 space-y-3 ml-6">
            <li>Understand how Outcome School works</li>
            <li>Know what is expected of you as a student</li>
            <li>Learn how to use the digital tools that will support your success</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="text-center mb-10">
          <p className="text-xl font-medium text-gray-900">
            📩 Contact: <a href="mailto:admission@outcomeschool.org" className="text-indigo-600 hover:underline">admission@outcomeschool.org</a>
          </p>
        </div>

        {/* Student Instructions */}
        <div className="bg-purple-50 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-purple-900 mb-6 text-center">
            Student Instructions
          </h3>
          <ul className="list-disc list-inside text-lg text-gray-800 space-y-3 ml-6">
            <li>Read each section carefully</li>
            <li>Mark each step as completed before moving forward</li>
            <li>Your progress is saved automatically on this device</li>
          </ul>
          <p className="mt-6 text-lg text-gray-700 text-center font-medium">
            This ensures that every student begins with clarity, alignment, and confidence.
          </p>
        </div>

        {/* Next Button */}
        <div className="text-center mt-12">
          <Link to="/student/step-two"> {/* Adjust to your next step path */}
            <button className="px-10 py-4 bg-indigo-600 text-white font-bold text-xl uppercase rounded-lg shadow-xl hover:bg-indigo-700 transition">
              Next Step
            </button>
          </Link>
        </div>
      </div>
    </div>



    </>
  )
}

export default StepOne
