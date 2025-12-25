// src/pages/onboarding/Step5.tsx
import { useNavigate } from 'react-router-dom';
import slackLogo from '../../assets/slack-logo.svg'; // ← Add your Slack logo here (download official one from slack.com/brand)
import StudentWelcomeNav from '../StudentWelcomeNav';

const TOTAL_STEPS = 12; // Update if you have more steps

const StepFive = () => {
  const navigate = useNavigate();
  const currentStep = 5;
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

        {/* Step Title with Slack Logo */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <img src={slackLogo} alt="Slack Logo" className="w-12 h-12" />
          <h1 className="text-3xl md:text-4xl font-bold text-indigo-900">
            Step 5: Tools & Platforms — Slack Communication
          </h1>
        </div>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 text-center">
          <img src={slackLogo} alt="Slack" className="inline-block w-8 h-8 mr-2 align-middle" />
          Slack is the <strong className="text-indigo-700">primary communication hub</strong> at Outcome School.
        </p>

        {/* Channels You'll Be Added To */}
        <section className="mb-10 bg-indigo-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
            <img src={slackLogo} alt="Slack" className="w-8 h-8" />
            You will be added to:
          </h2>
          <ul className="list-disc list-inside space-y-3 text-lg text-gray-800 ml-6">
            <li>Your cohort’s student channel</li>
            <li>Community channels for updates and events</li>
          </ul>
        </section>

        {/* How Slack is Used */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <img src={slackLogo} alt="Slack" className="w-8 h-8" />
            Slack is used for:
          </h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {["Announcements", "Questions", "Class updates", "Resource sharing", "Emergency communication"].map((use) => (
              <div key={use} className="bg-purple-50 p-5 rounded-lg border border-purple-100 text-center">
                <p className="text-lg font-medium text-gray-800">{use}</p>
              </div>
            ))}
          </ul>
        </section>

        {/* Post-Class Slackbot Check-In */}
        <section className="mb-12 bg-indigo-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
            <img src={slackLogo} alt="Slack" className="w-8 h-8" />
            Post-Class Slackbot Check-In (Very Important)
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            After every class, a Slackbot check-in appears.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            <strong>One designated team member must complete it.</strong>
          </p>
          <p className="text-lg text-gray-700 mb-4">The Slackbot asks:</p>
          <ul className="list-disc list-inside space-y-3 text-lg text-gray-800 ml-6">
            <li>What went well in the session?</li>
            <li>What could be improved?</li>
            <li>Any recurring student questions?</li>
            <li>Any follow-ups needed?</li>
          </ul>
          <p className="mt-6 text-lg text-gray-700 font-medium">
            This ensures smooth transitions and better preparation for future classes.
          </p>
        </section>

        {/* Quick Start Guide */}
        <section className="mb-12 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex justify-center items-center gap-3">
            <img src={slackLogo} alt="Slack" className="w-8 h-8" />
            How to use Slack | Your quick start guide | Slack 101
          </h3>
          <a
            href="https://slack.com/help/articles/218080037-Getting-started-for-new-members"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:underline text-lg font-medium"
          >
            Click here for Slack's official beginner guide →
          </a>
        </section>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 mt-12">
          <button
            onClick={() => navigate('/onboarding/step4')}
            className="px-8 py-4 bg-gray-600 text-white font-medium text-lg rounded-lg hover:bg-gray-700 transition flex-1"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/onboarding/complete')} // or final page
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

export default StepFive;