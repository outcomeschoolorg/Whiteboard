// src/pages/onboarding/Step11.tsx
import {  useNavigate } from 'react-router-dom';
import StudentWelcomeNav from '../StudentWelcomeNav';

const TOTAL_STEPS = 12; // Update if you have more steps

const StepEleven = () => {
  const navigate = useNavigate();
  const currentStep = 11;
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

        {/* Step Title with VS Code Logo */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-indigo-900">
            Step 11: Tools & Platforms — Visual Studio Code (VSCode)
          </h1>
        </div>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 text-center">
          VSCode is a <strong className="text-indigo-700">professional-grade code editor</strong>.
        </p>

        {/* What Students Use It For */}
        <section className="mb-12 bg-indigo-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
            Students use it for:
          </h2>
          <ul className="space-y-6 text-lg text-gray-800">
            <li className="flex items-start gap-4">
              <span className="text-2xl text-black">•</span>
              <span>Coding practice</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-2xl text-black">•</span>
              <span>Building real-world projects</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-2xl text-black">•</span>
              <span>Debugging and testing</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-2xl text-black">•</span>
              <span>GitHub integration</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-2xl text-black">•</span>
              <span>Collaboration with Live Share</span>
            </li>
          </ul>
          <p className="mt-8 text-lg text-gray-700 font-medium mb-5">
This tool mirrors industry workflows.
          </p>
          <p className="mt-8 text-lg text-gray-700 font-medium mb-5">
          Learn Visual Studio Code in 7min (Official Beginner Tutorial)
          </p>
            <iframe
    height="315"
    className="rounded-lg my-5 w-full"
    src="https://www.youtube.com/embed/B-s71n0dHUk"
    title=" Joining a Zoom Meeting"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
  ></iframe>
        </section>

     

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 mt-12">
          <button
            onClick={() => navigate('/student/step-ten')} // Adjust to previous step
            className="px-12 py-4 bg-gray-600 text-white font-medium text-lg rounded-lg transition"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/student/step-twelve')} 
            className="px-12 py-4 color text-white font-bold text-xl rounded-lg shadow-lg  transition"
          >
            Next
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default StepEleven;