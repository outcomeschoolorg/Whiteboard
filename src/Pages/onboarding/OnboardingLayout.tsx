// src/pages/onboarding/OnboardingLayout.tsx
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { steps } from '../Instructor/Steps/index';
import NavBar from '../../Component/NavBar';
import { canOpenStep, getProgress, markVisited, resumeStep } from '../../onboardingProgress';
import { selectInstructor } from '../../selectors';

const OnboardingLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentId = location.pathname.split('/').pop()!;
  const currentIndex = steps.findIndex(s => s.id === currentId);
  const progress = Math.round(((currentIndex + 1) / steps.length) * 100);

  const userId = useSelector(selectInstructor)._id;
  const saved = getProgress('instructor', userId);
  const allowed = canOpenStep(saved, currentIndex + 1);

  useEffect(() => {
    if (allowed) markVisited('instructor', userId, currentIndex + 1);
  }, [allowed, userId, currentIndex]);

  const goNext = () => {
    if (currentIndex < steps.length - 1) {
      navigate(`/onboarding/${steps[currentIndex + 1].id}`);
    }
  };

  const goBack = () => {
    if (currentIndex > 0) {
      navigate(`/onboarding/${steps[currentIndex - 1].id}`);
    }
  };

  if (!allowed) {
    const next = saved.videoDone
      ? `/onboarding/${steps[resumeStep(saved, steps.length) - 1].id}`
      : '/instructor/welcome';
    return <Navigate to={next} replace />;
  }

  return (
    <>
      <NavBar />
      <div className="bg-white min-h-screen">
        <div className="container mx-auto w-[90%] lg:w-[85%] py-12">

          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-800">
            Onboarding Guide
          </h1>

          <div className="mb-5">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Progress</span>
              <span>{progress}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-[#5126BF] h-3 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-2xl shadow-xl p-5 lg:p-10 min-h-[500px] mb-10">
            <Outlet />
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center">
            <button
              onClick={goBack}
              className={`px-4 py-3 rounded-xl font-bold text-lg transition-all ${currentIndex <= 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-md'
                }`}
              disabled={currentIndex <= 0}
            >
              ← Previous
            </button>

            <span className="text-xl font-semibold text-gray-700">
              Step {currentIndex + 1} of {steps.length}
            </span>

            <button
              onClick={goNext}
              className={`px-5 py-3 rounded-xl font-bold text-lg transition-all ${currentIndex >= steps.length - 1
                  ? 'bg-[#5126BF] text-white cursor-default'
                  : 'bg-[#5126BF] hover:bg-purple-700 text-white shadow-md'
                }`}
              disabled={currentIndex >= steps.length - 1}
            >
              {currentIndex >= steps.length - 1 ? 'Completed!' : 'Next →'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default OnboardingLayout;