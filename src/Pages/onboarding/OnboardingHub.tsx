// src/pages/onboarding/OnboardingHub.tsx
import { Link } from 'react-router-dom';
import NavBar from '../../Component/NavBar';
import { steps } from '../Instructor/Steps/index';

const OnboardingHub = () => {
  return (
    <>
      <NavBar />
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="container mx-auto max-w-5xl px-6 py-16 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Welcome to Outcome School
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Complete the onboarding steps below to become an official instructor and join our mission.
          </p>

          <div className="grid gap-6 mt-10">
            {steps.map((step, index) => (
              <Link
                key={step.id}
                to={`/onboarding/${step.id}`}
                className="block bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all hover:-translate-y-1 border-l-8 border-[#5126BF]"
              >
                <div className="flex justify-between items-center">
                  <div className="text-left">
                    <span className="text-sm font-bold text-[#5126BF] uppercase tracking-wider">
                      Step {index + 1}
                    </span>
                    <h3 className="text-2xl font-bold text-gray-800 mt-2">{step.title}</h3>
                  </div>
                  <span className="text-4xl">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default OnboardingHub;