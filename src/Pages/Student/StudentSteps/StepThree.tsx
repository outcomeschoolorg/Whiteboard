import { useNavigate } from 'react-router-dom';
import StudentWelcomeNav from '../StudentWelcomeNav';

const TOTAL_STEPS = 12; // Change to your total number of steps
const StepThree = () => {
  const navigate = useNavigate();
  const currentStep = 3;
  const progressPercentage = (currentStep / TOTAL_STEPS) * 100;

  const handleBack = () => navigate('/onboarding/step-two');
  const handleNext = () => navigate('/onboarding/step-four');

  return (
     <>
    <StudentWelcomeNav />
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-12">
        {/* Progress Bar */}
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

        {/* Step Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-8 text-center">
          Step 3: Our Instructors
        </h1>

        {/* Main Content */}
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
          Outcome School instructors come from diverse professional and personal backgrounds.
        </p>

        <ul className="list-disc list-inside text-lg text-gray-700 space-y-3 mb-8 ml-6">
          <li>Some work full-time in tech.</li>
          <li>Some are entrepreneurs.</li>
          <li>Some are career changers.</li>
        </ul>

        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          What unites them is a shared commitment to student success.  
          Engagement styles may differ, but dedication does not.
        </p>

        <div className="bg-indigo-50 p-6 rounded-xl">
          <p className="text-xl font-semibold text-indigo-900 mb-4">
            Students are expected to:
          </p>
          <ul className="list-disc list-inside text-lg text-gray-700 space-y-3 ml-6">
            <li>Follow instructor guidance</li>
            <li>Engage respectfully</li>
            <li>Use feedback to improve</li>
          </ul>
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 mt-12">
          <button
            onClick={handleBack}
            className="px-8 py-4 bg-gray-600 text-white font-medium text-lg rounded-lg hover:bg-gray-700 transition flex-1"
          >
            Back
          </button>

          <button
            onClick={handleNext}
            className="px-8 py-4 bg-indigo-600 text-white font-bold text-xl uppercase rounded-lg shadow-lg hover:bg-indigo-700 transition flex-1"
          >
            Next
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default StepThree;