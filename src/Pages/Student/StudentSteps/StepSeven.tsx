// src/pages/onboarding/Step7.tsx
import { useNavigate } from 'react-router-dom';
import googleLogo from '../../assets/google-logo.svg'; // ← Add official Google logo here (download from Google Brand Resources)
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
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-12">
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
          <img src={googleLogo} alt="Google Logo" className="w-12 h-12" />
          <h1 className="text-3xl md:text-4xl font-bold text-indigo-900">
            Step 7: Tools & Platforms — Google Classroom
          </h1>
        </div>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 text-center">
          <img src={googleLogo} alt="Google" className="inline-block w-8 h-8 mr-2 align-middle" />
          Google Classroom is the <strong className="text-indigo-700">central learning hub</strong>.
        </p>

        {/* What Students Use It For */}
        <section className="mb-12 bg-indigo-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
            <img src={googleLogo} alt="Google" className="w-8 h-8" />
            Students use it to:
          </h2>
          <ul className="space-y-6 text-lg text-gray-800">
            <li className="flex items-start gap-4">
              <img src={googleLogo} alt="Google" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Access lecture slides and materials</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={googleLogo} alt="Google" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Submit assignments and projects</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={googleLogo} alt="Google" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Track deadlines and grades</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={googleLogo} alt="Google" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Participate in discussions</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={googleLogo} alt="Google" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Receive announcements</span>
            </li>
          </ul>
          <p className="mt-8 text-lg text-gray-700 font-medium text-center">
            It ensures everything is organized, transparent, and accessible.
          </p>
        </section>

        {/* How to Join */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <img src={googleLogo} alt="Google" className="w-8 h-8" />
            How to use a class code to join a Google Classroom class
          </h2>
          <div className="bg-purple-50 p-6 rounded-xl">
            <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800">
              <li>Sign in to your Google account (use your school or personal Gmail)</li>
              <li>Open Google Classroom: <span className="font-medium">classroom.google.com</span></li>
              <li>Click the "+" button in the top right → "Join class"</li>
              <li>Enter the class code (provided by your instructor in Slack or email)</li>
              <li>Click "Join" — you're in!</li>
            </ol>
            <p className="mt-6 text-center text-lg text-indigo-700 font-medium">
              Tip: Bookmark the link and check daily for updates!
            </p>
          </div>
        </section>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 mt-12">
          <button
            onClick={() => navigate('/onboarding/step6')}
            className="px-8 py-4 bg-gray-600 text-white font-medium text-lg rounded-lg hover:bg-gray-700 transition flex-1"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/onboarding/complete')} // or your final page
            className="px-8 py-4 bg-indigo-600 text-white font-bold text-xl uppercase rounded-lg shadow-lg hover:bg-indigo-700 transition flex-1"
          >
            Finish Onboarding
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default StepSeven;