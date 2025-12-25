
import { useNavigate } from 'react-router-dom';
// import githubLogo from '../../assets/github-logo.svg'; 
import StudentWelcomeNav from '../StudentWelcomeNav';

const TOTAL_STEPS = 12; 

const StepTwelve = () => {
  const navigate = useNavigate();
  const currentStep = 12;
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

        {/* Step Title with GitHub Logo */}
        <div className="flex items-center justify-center gap-4 mb-8">
            <i className="fa-brands fa-github"></i>
          {/* <img src={githubLogo} alt="GitHub Logo" className="w-12 h-12" /> */}
          <h1 className="text-3xl md:text-4xl font-bold text-indigo-900">
            Step 12: Tools & Platforms — GitHub
          </h1>
        </div>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 text-center">
            <i className="fa-brands fa-github"></i>
          {/* <img src={githubLogo} alt="GitHub" className="inline-block w-8 h-8 mr-2 align-middle" /> */}
          GitHub teaches <strong className="text-indigo-700">real-world engineering practices</strong>.
        </p>

        {/* What Students Will Do */}
        <section className="mb-12 bg-indigo-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
            {/* <img src={githubLogo} alt="GitHub" className="w-8 h-8" /> */}
            <i className="fa-brands fa-github"></i>
            Students will:
          </h2>
          <ul className="space-y-6 text-lg text-gray-800">
            <li className="flex items-start gap-4">
            <i className="fa-brands fa-github"></i>
              {/* <img src={githubLogo} alt="GitHub" className="w-6 h-6 mt-1 flex-shrink-0" /> */}
              <span>Host projects publicly or privately</span>
            </li>
            <li className="flex items-start gap-4">
                            <i className="fa-brands fa-github"></i>
              {/* <img src={githubLogo} alt="GitHub" className="w-6 h-6 mt-1 flex-shrink-0" /> */}
              <span>Collaborate using branches and pull requests</span>
            </li>
            <li className="flex items-start gap-4">
                            <i className="fa-brands fa-github"></i>
              {/* <img src={githubLogo} alt="GitHub" className="w-6 h-6 mt-1 flex-shrink-0" /> */}
              <span>Track changes with version control</span>
            </li>
            <li className="flex items-start gap-4">
                            <i className="fa-brands fa-github"></i>
              {/* <img src={githubLogo} alt="GitHub" className="w-6 h-6 mt-1 flex-shrink-0" /> */}
              <span>Write professional READMEs and documentation</span>
            </li>
            <li className="flex items-start gap-4">
                            <i className="fa-brands fa-github"></i>
              {/* <img src={githubLogo} alt="GitHub" className="w-6 h-6 mt-1 flex-shrink-0" /> */}
              <span>Build a public portfolio for employers to see</span>
            </li>
          </ul>
        </section>

        {/* Example Workflow */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            {/* <img src={githubLogo} alt="GitHub" className="w-8 h-8" /> */}
                        <i className="fa-brands fa-github"></i>
            Example Workflow
          </h2>
          <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800 ml-6">
            <li>Create a new repository on GitHub</li>
            <li>Clone the repository to your local machine (VSCode)</li>
            <li>Write and edit your code</li>
            <li>Commit your changes with meaningful messages</li>
            <li>Push updates to GitHub</li>
            <li>Collaborate: create branches, open pull requests</li>
            <li>Document your work with READMEs and comments</li>
          </ol>
        </section>

        {/* What is GitHub? */}
        <section className="mb-12 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex justify-center items-center gap-3">
            {/* <img src={githubLogo} alt="GitHub" className="w-8 h-8" /> */}
                        <i className="fa-brands fa-github"></i>
            What is GitHub?
          </h3>
          <a
            href="https://docs.github.com/en/get-started/start-your-journey"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:underline text-lg font-medium inline-flex items-center gap-2"
          >
            Official GitHub Getting Started Guide →
                        <i className="fa-brands fa-github"></i>
            {/* <img src={githubLogo} alt="GitHub" className="w-6 h-6" /> */}
          </a>
        </section>

        {/* Why This Matters */}
        <section className="mb-12 bg-indigo-50 p-8 rounded-xl text-center">
          <h2 className="text-2xl font-bold text-indigo-900 mb-6">
            Why This Matters
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            This onboarding process is designed to:
          </p>
          <ul className="list-disc list-inside space-y-4 text-lg text-gray-800 mx-auto max-w-2xl">
            <li>Prepare students for real careers, not just classes</li>
            <li>Teach industry-standard tools from day one</li>
            <li>Build confidence, structure, and accountability</li>
            <li>Create long-term economic opportunity through skills and portfolio</li>
          </ul>
        </section>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 mt-12">
          <button
            onClick={() => navigate('/onboarding/step10')} // Adjust to previous step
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

export default StepTwelve;