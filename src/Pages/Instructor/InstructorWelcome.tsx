import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { getProgress, markVideoDone } from '../../onboardingProgress';
import { selectInstructor } from '../../selectors';
import instructor from '../../assets/videos/instructor.mp4';
import WelcomeNav from './WelcomeNav';

const InstructorWelcome = () => {
  const userId = useSelector(selectInstructor)._id;
  const [hasWatched, setHasWatched] = useState(() => getProgress('instructor', userId).videoDone);

  const handleVideoEnd = () => {
    markVideoDone('instructor', userId);
    setHasWatched(true);
  };

  return (
    <>
      <WelcomeNav />

      <div className="flex flex-col items-center justify-center min-h-screen px-4">
         <p className="text-gray-700 text-xl font-medium mb-6 text-center">
    Please watch the full onboarding video. <br />
    The "Next" button will appear when finished.
  </p>
        <video
          width="600"
          controls
          loop={false} // ← Important: disable loop so "ended" event fires
          playsInline
          muted={false}
          className="max-w-full h-auto rounded-lg shadow-lg"
          onEnded={handleVideoEnd} // ← Triggers when video finishes
        >
          <source src={instructor} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Next button only shows after video ends */}
        {hasWatched && (
          <Link to="/onboarding/welcome">
            <button className="mt-4 px-8 py-4 bg-[#5126BF] text-white rounded-md uppercase font-medium text-xl transition">
              Next
            </button>
          </Link>
        )}
      </div>
    </>
  );
};

export default InstructorWelcome;