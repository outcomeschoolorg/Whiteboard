// src/pages/onboarding/Step4.tsx
import { useNavigate } from 'react-router-dom';
import StudentWelcomeNav from '../StudentWelcomeNav';

const TOTAL_STEPS = 12;

const StepFour = () => {
  const navigate = useNavigate();
  const currentStep = 4;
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

        <h1 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-8 text-center">
          Step 4: Community Guidelines, Availability & Dropout Policy
        </h1>

        <p className="text-xl text-center text-gray-700 mb-10 font-medium">
          Outcome School is committed to maintaining a <span className="text-indigo-700 font-bold">safe, respectful, and inclusive</span> learning environment.
        </p>

        {/* Student Expectations */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Student Expectations</h2>
          <div className="space-y-4">
            {[
              "Treat peers and instructors with respect",
              "Show professionalism in online and offline spaces",
              "Communicate clearly if issues arise"
            ].map((item) => (
              <div key={item} className="flex items-center gap-4 bg-purple-50 p-4 rounded-lg border border-purple-100">
                <div className="flex items-start gap-3">
  <span className="text-2xl ">•</span>
  <p className="text-lg text-gray-800 mt-1">{item}</p>
</div>
              </div>
            ))}
          </div>
        </section>

        {/* Attendance */}
        <section className="mb-12 bg-indigo-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-indigo-900 mb-4">Attendance & Availability</h2>
          <p className="text-lg text-gray-700">
            If you cannot attend a class:
          </p>
         <p className="mt-3 text-lg font-medium text-indigo-800 pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-indigo-800 before:text-2xl before:leading-none before:-translate-y-0.5">
  Notify your team and Outcome School staff as early as possible
</p>
        </section>

        {/* Withdrawal */}
        <section className="mb-12 bg-pink-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-pink-900 mb-4">Withdrawal Policy</h2>
          <p className="text-lg text-gray-700">
            If you need to withdraw:
          </p>
          <p className="mt-3 text-lg font-medium text-pink-800">
            <span className="text-2xl mx-3 ">•</span>
            Inform Outcome School promptly so another student can take your place
          </p>
        </section>

        {/* Student Rights */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Student Rights</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Inclusion and belonging",
              "Growth and learning opportunities",
              "Recognition for effort and achievement",
              "Support and guidance",
              "Recommendations and mentorship when earned"
            ].map((right) => (
              <div key={right} className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-100 text-center">
                <p className="text-lg font-medium text-gray-800">{right}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 mt-12">
          <button
            onClick={() => navigate('/onboarding/step-three')}
            className="px-12 py-4 bg-gray-600 text-white font-medium text-lg rounded-lg hover:bg-gray-700 transition "
          >
            Back
          </button>
          <button
            onClick={() => navigate('/onboarding/step-five')} // or final page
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

export default StepFour;