// src/pages/onboarding/Step7.tsx
import { Link, useNavigate } from 'react-router-dom';
import StudentWelcomeNav from '../StudentWelcomeNav';

const TOTAL_STEPS = 12; // Update if you have more steps

const StepSeven = () => {
  const navigate = useNavigate();
  const currentStep = 7;
  const progressPercentage = (currentStep / TOTAL_STEPS) * 100;

  return (
     <>
      <StudentWelcomeNav />
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-12">
        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium text-gray-600">Step {currentStep} of {TOTAL_STEPS}</span>
            <span className="text-sm font-medium text-indigo-600">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Step Title with Google Logo */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-indigo-900">
            Step 7: Tools & Platforms — Google Classroom
          </h1>
        </div>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 text-center">
          Google Classroom is the <strong className="text">central learning hub</strong>.
        </p>

        {/* What Students Use It For */}
        <section className="mb-12 bg-indigo-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
            Students use it to:
          </h2>
          <ul className="space-y-6 text-lg text-gray-800">
            <li className="flex items-start gap-4">
              <span className="text-2xl text-black">•</span>
              <span>Access lecture slides and materials</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-2xl text-black">•</span>
              <span>Submit assignments and projects</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-2xl text-black">•</span>
              <span>Track deadlines and grades</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-2xl text-black">•</span>
              <span>Participate in discussions</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-2xl text-black">•</span>
              <span>Receive announcements</span>
            </li>
          </ul>
          <p className="mt-8 text-lg text-gray-700 font-medium mb-5">
            It ensures everything is organized, transparent, and accessible.
          </p>
           <Link to="https://www.youtube.com/watch?v=AslCn9cZ75w" className="mt-6 text-center text-lg text hover:underline font-medium">
              How to use a class code to join a Google Classroom class
            </Link>
        </section>

       

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 mt-12">
          <button
            onClick={() => navigate('/onboarding/step-six')}
            className="px-12 py-4 bg-gray-600 text-white font-medium text-lg rounded-lg hover:bg-gray-700 transition"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/onboarding/step-eight')} // or your final page
            className="px-12 py-4 color text-white font-bold text-xl uppercase rounded-lg shadow-lg transition "
          >
           Next
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default StepSeven;