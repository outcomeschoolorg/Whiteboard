
import {  useNavigate } from 'react-router-dom';
import StudentWelcomeNav from '../StudentWelcomeNav';

const TOTAL_STEPS = 12; // Update if more steps

const StepSix = () => {
  const navigate = useNavigate();
  const currentStep = 6;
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

          {/* Step Title with Zoom Logo */}
          <div className="flex items-center justify-center gap-4 mb-8">
            {/* <img src={zoomLogo} alt="Zoom Logo" className="w-12 h-12" /> */}
            <h1 className="text-3xl md:text-4xl font-bold text-indigo-900">
              Step 6: Tools & Platforms — Zoom
            </h1>
          </div>

          <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 text-center">
            Zoom is used for <strong className="text-indigo-700">live instruction</strong>.
          </p>

          {/* Key Guidelines */}
          <section className="mb-12 bg-indigo-50 p-8 rounded-xl">
            <h2 className="text-2xl font-bold text-indigo-900 mb-6  items-center gap-3">
              Key Guidelines
            </h2>
            <ul className="space-y-6 text-lg text-gray-800 ">
              <li className="flex items-start gap-3">
                <span className="text-2xl text-black">•</span>
                <span><strong>Install the Zoom app</strong> (browser use is limited)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl text-black">•</span>
                <span>Use the same semester Zoom link (pinned in Slack)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl text-black">•</span>
                <span>Join up to 45 minutes early if needed</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl text-black">•</span>
                <span>Sessions are recorded for learning purposes</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl text-black">•</span>
                <span>

                  Joining a Zoom Meeting
                </span>
              </li>
              <li className="flex items-start gap-3">
                <iframe

                  height="315"
                  className="rounded-lg my-5 w-full"
                  src="https://www.youtube.com/embed/pAMDxH_H_Cs"
                  title=" Joining a Zoom Meeting"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>

              </li>
            </ul>

          </section>



          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row justify-between gap-6 mt-12">
            <button
              onClick={() => navigate('/student/step-five')}
              className="px-8 py-4 bg-gray-600 text-white font-medium text-lg rounded-lg transition"
            >
              Back
            </button>
            <button
              onClick={() => navigate('/student/step-seven')}
              className="px-8 py-4 color text-white font-bold text-xl rounded-lg shadow-lg hover:bg-indigo-700 transition"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default StepSix;