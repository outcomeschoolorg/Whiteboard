// src/pages/onboarding/Step11.tsx
import { useNavigate } from 'react-router-dom';
import vscodeLogo from '../../assets/vscode-logo.svg'; // ← Add official VS Code logo here
import StudentWelcomeNav from '../StudentWelcomeNav';

const TOTAL_STEPS = 11; // Update if you have more steps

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
          <img src={vscodeLogo} alt="Visual Studio Code Logo" className="w-12 h-12" />
          <h1 className="text-3xl md:text-4xl font-bold text-indigo-900">
            Step 11: Tools & Platforms — Visual Studio Code (VSCode)
          </h1>
        </div>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 text-center">
          <img src={vscodeLogo} alt="VS Code" className="inline-block w-8 h-8 mr-2 align-middle" />
          VSCode is a <strong className="text-indigo-700">professional-grade code editor</strong>.
        </p>

        {/* What Students Use It For */}
        <section className="mb-12 bg-indigo-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
            <img src={vscodeLogo} alt="VS Code" className="w-8 h-8" />
            Students use it for:
          </h2>
          <ul className="space-y-6 text-lg text-gray-800">
            <li className="flex items-start gap-4">
              <img src={vscodeLogo} alt="VS Code" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Coding practice</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={vscodeLogo} alt="VS Code" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Building real-world projects</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={vscodeLogo} alt="VS Code" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Debugging and testing</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={vscodeLogo} alt="VS Code" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>GitHub integration</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={vscodeLogo} alt="VS Code" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Collaboration with Live Share</span>
            </li>
          </ul>
          <p className="mt-8 text-lg text-gray-700 font-medium text-center">
            This tool mirrors industry workflows and prepares students for real developer environments.
          </p>
        </section>

        {/* Learn VS Code Link */}
        <section className="mb-12 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex justify-center items-center gap-3">
            <img src={vscodeLogo} alt="VS Code" className="w-8 h-8" />
            Learn Visual Studio Code in 7min (Official Beginner Tutorial)
          </h3>
          <a
            href="https://code.visualstudio.com/docs/getstarted/introvideos" // Official VS Code intro videos
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:underline text-lg font-medium inline-flex items-center gap-2"
          >
            Watch the official VS Code beginner tutorials →
            <img src={vscodeLogo} alt="VS Code" className="w-6 h-6" />
          </a>
          <p className="mt-4 text-gray-600">
            Or try this 7-minute quick start: <a href="https://www.youtube.com/watch?v=VqCgcpAypFQ" target="_blank" className="text-indigo-600 hover:underline">Visual Studio Code Tutorial for Beginners</a>
          </p>
        </section>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 mt-12">
          <button
            onClick={() => navigate('/onboarding/step9')} // Adjust to previous step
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

export default StepEleven;