// src/pages/onboarding/Step10.tsx
import { useNavigate } from 'react-router-dom';
import googleLogo from '../../assets/google-logo.svg'; // Reuse the same Google logo from Step 7
import StudentWelcomeNav from '../StudentWelcomeNav';

const TOTAL_STEPS = 10; // Update if you have more steps

const StepTen = () => {
  const navigate = useNavigate();
  const currentStep = 10;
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
            Step 10: Tools & Platforms — Google Colab (Data & AI Students)
          </h1>
        </div>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 text-center">
          <img src={googleLogo} alt="Google" className="inline-block w-8 h-8 mr-2 align-middle" />
          Google Colab allows students to work in the cloud with powerful computing resources.
        </p>

        {/* What Students Can Do */}
        <section className="mb-12 bg-indigo-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
            <img src={googleLogo} alt="Google" className="w-8 h-8" />
            Students use Google Colab to:
          </h2>
          <ul className="space-y-6 text-lg text-gray-800">
            <li className="flex items-start gap-4">
              <img src={googleLogo} alt="Google" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Write and run Python in the cloud</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={googleLogo} alt="Google" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Build data science and machine learning projects</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={googleLogo} alt="Google" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Collaborate in real time with teammates</span>
            </li>
            <li className="flex items-start gap-4">
              <img src={googleLogo} alt="Google" className="w-6 h-6 mt-1 flex-shrink-0" />
              <span>Visualize data and results with charts and plots</span>
            </li>
          </ul>
          <p className="mt-8 text-lg text-gray-700 font-medium text-center">
            Students also learn how to present notebooks professionally for interviews and job applications.
          </p>
        </section>

        {/* Get Started Link */}
        <section className="mb-12 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex justify-center items-center gap-3">
            <img src={googleLogo} alt="Google" className="w-8 h-8" />
            Get started with Google Colaboratory (Coding TensorFlow)
          </h3>
          <a
            href="https://colab.research.google.com/" // Official Colab link
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:underline text-lg font-medium inline-flex items-center gap-2"
          >
            Open Google Colab →
            <img src={googleLogo} alt="Google" className="w-6 h-6" />
          </a>
          <p className="mt-4 text-gray-600">
            Or watch a beginner tutorial: <a href="https://www.youtube.com/watch?v=some-video-id" target="_blank" className="text-indigo-600 hover:underline">Coding TensorFlow with Colab</a>
          </p>
        </section>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 mt-12">
          <button
            onClick={() => navigate('/onboarding/step8')} // Adjust to previous step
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

export default StepTen;