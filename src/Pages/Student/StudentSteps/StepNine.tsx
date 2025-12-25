// src/pages/onboarding/Step9.tsx
import { useNavigate } from 'react-router-dom';
import codepenLogo from '../../assets/codepen-logo.svg'; // ← Add official CodePen logo here
import StudentWelcomeNav from '../StudentWelcomeNav';

const TOTAL_STEPS = 12; // Update if you have more steps

const StepNine = () => {
  const navigate = useNavigate();
  const currentStep = 9;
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

        {/* Step Title with CodePen Logo */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <img src={codepenLogo} alt="CodePen Logo" className="w-12 h-12" />
          <h1 className="text-3xl md:text-4xl font-bold text-indigo-900">
            Step 9: Tools & Platforms — CodePen
          </h1>
        </div>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 text-center">
          <img src={codepenLogo} alt="CodePen" className="inline-block w-8 h-8 mr-2 align-middle" />
          CodePen is used for <strong className="text-indigo-700">front-end development practice</strong>.
        </p>

        {/* What Students Can Do */}
        <section className="mb-12 bg-indigo-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
            <img src={codepenLogo} alt="CodePen" className="w-8 h-8" />
            Students can:
          </h2>
          <ul className="space-y-6 text-lg text-gray-800">
            <li className="flex items-start gap-4">
              <img src={codepenLogo} alt="CodePen" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Write HTML, CSS, and JavaScript</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={codepenLogo} alt="CodePen" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>See results instantly</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={codepenLogo} alt="CodePen" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Share projects with peers</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={codepenLogo} alt="CodePen" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Learn by remixing public examples</span>
            </li>
          </ul>
          <p className="mt-8 text-lg text-gray-700 font-medium text-center">
            It supports rapid experimentation and creativity.
          </p>
        </section>

        {/* Justin H9 16x9 – Assuming this is a video or embed reference */}
        <section className="mb-12 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex justify-center items-center gap-3">
            <img src={codepenLogo} alt="CodePen" className="w-8 h-8" />
            Quick Start: CodePen 101 (Justin H9 16x9)
          </h3>
          {/* If you have a video embed or link for "Justin H9 16x9" – replace with your actual content */}
          <div className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center">
            <p className="text-gray-500">Embed your 16:9 CodePen intro video here (e.g., YouTube/Vimeo embed)</p>
            {/* Example embed (replace with real one): */}
            {/* <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
              title="CodePen 101"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe> */}
          </div>
          <p className="mt-4 text-lg text-indigo-600 font-medium">
            Watch this short guide to get started fast!
          </p>
        </section>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 mt-12">
          <button
            onClick={() => navigate('/onboarding/step7')} // Adjust to previous step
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

export default StepNine;