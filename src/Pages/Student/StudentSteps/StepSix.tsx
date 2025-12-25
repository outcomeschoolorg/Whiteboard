
import { useNavigate } from 'react-router-dom';
import slackLogo from '../../assets/slack-logo.svg'; // From previous step
import zoomLogo from '../../assets/zoom-logo.svg';   // ← Add official Zoom logo here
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

        {/* Step Title with Zoom Logo */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <img src={zoomLogo} alt="Zoom Logo" className="w-12 h-12" />
          <h1 className="text-3xl md:text-4xl font-bold text-indigo-900">
            Step 6: Tools & Platforms — Zoom
          </h1>
        </div>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 text-center">
          <img src={zoomLogo} alt="Zoom" className="inline-block w-8 h-8 mr-2 align-middle" />
          Zoom is used for <strong className="text-indigo-700">live instruction</strong>.
        </p>

        {/* Key Guidelines */}
        <section className="mb-12 bg-indigo-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
            <img src={zoomLogo} alt="Zoom" className="w-8 h-8" />
            Key Guidelines
          </h2>
          <ul className="space-y-6 text-lg text-gray-800">
            <li className="flex items-start gap-4">
              <img src={zoomLogo} alt="Zoom" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span><strong>Install the Zoom app</strong> (browser use is limited)</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={zoomLogo} alt="Zoom" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Use the same semester Zoom link (pinned in <img src={slackLogo} alt="Slack" className="inline w-6 h-6 mx-1" /> Slack)</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={zoomLogo} alt="Zoom" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Join up to 45 minutes early if needed</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={zoomLogo} alt="Zoom" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Sessions are recorded for learning purposes</span>
            </li>
          </ul>
        </section>

        {/* Joining a Zoom Meeting */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <img src={zoomLogo} alt="Zoom" className="w-8 h-8" />
            Joining a Zoom Meeting
          </h2>
          <div className="bg-purple-50 p-6 rounded-xl">
            <p className="text-lg text-gray-700 leading-relaxed">
              To join:
            </p>
            <ol className="list-decimal list-inside mt-4 space-y-3 text-lg text-gray-800 ml-6">
              <li>Open the Zoom app or browser</li>
              <li>Click the meeting link pinned in your cohort’s <img src={slackLogo} alt="Slack" className="inline w-6 h-6 mx-1" /> Slack channel</li>
              <li>Enter your full name as registered</li>
              <li>Test audio/video before class starts</li>
              <li>Mute yourself when not speaking</li>
            </ol>
          </div>
        </section>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 mt-12">
          <button
            onClick={() => navigate('/onboarding/step5')}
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

export default StepSix;