// src/pages/onboarding/Step2.tsx (or wherever you place your steps)
import {  useNavigate } from 'react-router-dom';
import StudentWelcomeNav from '../StudentWelcomeNav';

const TOTAL_STEPS = 12; // ← Change this to your actual total number of onboarding steps

const StepTwo = () => {
  const navigate = useNavigate();
  const currentStep = 2; // This is Step 2

  const progressPercentage = (currentStep / TOTAL_STEPS) * 100;

  const handleBack = () => {
    navigate('/onboarding/step-one'); // or '/onboarding/welcome' if Step 1 is welcome
  };

  const handleNext = () => {
    navigate('/onboarding/step-three'); // Adjust to your next step path
  };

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
          Step 2: Vision, Mission, Goals & Founding Values
        </h1>

        {/* Vision */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Vision</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Outcome School empowers underrepresented young people of color through technology and entrepreneurship, building not just résumés and products — but bridges, ecosystems, and futures.
          </p>
          <p className="mt-4 text-lg text-gray-700 leading-relaxed">
            This means we are focused on long-term impact, not short-term learning.
          </p>
        </section>

        {/* Mission */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Mission</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            To upskill young people from less privileged backgrounds so they can:
          </p>
          <ul className="list-disc list-inside mt-4 space-y-2 text-lg text-gray-700 ml-6">
            <li>Drive innovation</li>
            <li>Solve real-world problems</li>
            <li>Uplift their communities</li>
          </ul>
          <p className="mt-4 text-lg text-gray-700 leading-relaxed">
            Outcome School believes that when individuals grow, entire communities rise with them.
          </p>
        </section>

        {/* Resilience Over Rigidity */}
        <section className="mb-10 bg-indigo-50 p-6 rounded-xl">
          <h2 className="text-2xl font-semibold text-indigo-800 mb-4">Resilience Over Rigidity</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            At Outcome School:
          </p>
          <ul className="list-disc list-inside mt-4 space-y-2 text-lg text-gray-700 ml-6">
            <li>Setbacks become data</li>
            <li>Failure becomes feedback</li>
            <li>Growth is adaptive, not reactive</li>
          </ul>
          <p className="mt-4 text-lg text-gray-700">
            Mistakes are not punished — they are learning tools.
          </p>
        </section>

        {/* Goals */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Goals</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Our goal is to transform learners into:
          </p>
          <ul className="list-disc list-inside mt-4 space-y-2 text-lg text-gray-700 ml-6">
            <li>Innovators</li>
            <li>Problem-solvers</li>
            <li>Community builders</li>
          </ul>
          <p className="mt-4 text-lg text-gray-700">
            Graduates are expected to think beyond themselves and contribute meaningfully to society.
          </p>
        </section>

        {/* Founding Values */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Founding Values</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Dedication – Showing up consistently',
              'Determination – Persisting despite challenges',
              'Esteem – Respecting yourself and others',
              'Grit – Staying focused when things get hard',
              'Transparency – Honest communication and accountability',
            ].map((value, index) => (
              <li
                key={index}
                className="bg-purple-50 p-4 rounded-lg text-lg text-gray-800 border border-purple-100"
              >
                {value}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-lg text-gray-700 font-medium text-center">
            These values guide every class, decision, and interaction at Outcome School.
          </p>
        </section>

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

export default StepTwo;