// import React, { useState } from "react";
// import NavBar from "../Component/NavBar";

import NavBar from "../Component/NavBar"

// type Step = {
//     title: string;
//     description: string;
// };

// const steps: Step[] = [
//     {
//         title: "Step 1: Welcome",
//         description: "Hello, volunteer! Thanks for checking out the teacher hub and supporting Outcome School students!",
//     },
//     {
//         title: "Step 2: Vision, Mission, Goals, and Founding Values",
//         description: "Outcome School is designed to be a catalyst, not just for skill acquisition, but for transformation....",
//     },
//     {
//         title: "Step 3: Our Students",
//         description: "Our students come from diverse backgrounds and life situations...",
//     },
//     {
//         title: "Step 4: Instructor Expectations",
//         description: "You won’t be teaching alone. Depending on the course, you’ll be part of a teaching team...",
//     },
//     {
//         title: "Step 5: Community Guidelines, Availability, Dropout Policy, and Volunteer Rights",
//         description: "Outcome School aims to be a safe learning environment for all...",
//     },
//     {
//         title: "Step 6: Tools & Platforms — Course Sheet",
//         description: "We use the Course Sheet to organize the course. Volunteers indicate their availability...",
//     },
//     {
//         title: "Step 7: Tools & Platforms — Slack Communication and Post-Class Slackbot Check-In",
//         description: "Slack is our primary communication platform...",
//     },
//     {
//         title: "Step 8: Tools & Platforms — Zoom Setup, Host Controls, and Recording Procedures",
//         description: "Zoom is our video conferencing tool for the classes...",
//     },
//     {
//         title: "Step 9: Tools & Platforms — Attendance Tracker",
//         description: "The teaching assistant tracks attendance every regular class...",
//     },
//     {
//         title: "Step 10: Tools & Platforms — Google Classroom",
//         description: "We use Google Classroom to share material and review projects...",
//     },
//     {
//         title: "Step 11: Tools & Platforms — Class Engagement Tools",
//         description: "Outcome School uses Mentimeter and Kahoot to increase engagement...",
//     },
//     {
//         title: "Step 12: Self-Onboarding — Tools Setup and Volunteer Agreement Process",
//         description: "If you are a returning instructor, you may skip this step. Please set up Slack, Google Calendar, Zoom, Google Classroom, and Course Sheet...",
//     },
//     {
//         title: "Step 13: AI Usage at Outcome School",
//         description: "AI is now a powerful part of how professionals learn and create. We expect students to use AI responsibly...",
//     },
// ];

// const Student: React.FC = () => {
//     const [currentStep, setCurrentStep] = useState(0);

//     const handleNext = () => {
//         if (currentStep < steps.length - 1) {
//             setCurrentStep((prev) => prev + 1);
//         }
//     };

//     const handleBack = () => {
//         if (currentStep > 0) {
//             setCurrentStep((prev) => prev - 1);
//         }
//     };

//     return (
//         <>
//             <NavBar />

//             <div className="bg-white">
//                 <div className="container mx-auto w-[80%] mb-10 py-[5em]">

//                     <h1 className="text-5xl font-semibold mb-8 text-gray-800">
//                             Onboarding Guide
//                     </h1>

//                     <div
//                         key={currentStep}
//                         className="transition-all duration-300 ease-in-out"
//                     >
//                         <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md shadow-sm">
//                             <h2 className="text-lg font-semibold text-gray-800">
//                                 {steps[currentStep].title}
//                             </h2>
//                             <p className="text-gray-600 mt-2">{steps[currentStep].description}</p>
//                         </div>
//                     </div>

//                     {/* Controls */}
//                     <div className="flex items-center justify-between mt-8">
//                         <button
//                             onClick={handleBack}
//                             disabled={currentStep === 0}
//                             className={` mb-[2em] text-white rounded-[10px] px-5 py-3 font-medium text-[15px] transition 
//             ${currentStep === 0
//                                     ? "bg-gray-300 cursor-not-allowed"
//                                     : "color"
//                                 }`}
//                         >
//                             ← Back
//                         </button>

//                         <span className="text-gray-700 font-medium">
//                             Step {currentStep + 1} of {steps.length}
//                         </span>

//                         <button
//                             onClick={handleNext}
//                             disabled={currentStep === steps.length - 1}
//                             className={`px-4 py-2 rounded-md text-white font-medium transition 
//             ${currentStep === steps.length - 1
//                                     ? "bg-gray-300 cursor-not-allowed"
//                                     : "color"
//                                 }`}
//                         >
//                             Next →
//                         </button>
//                     </div>

//                 </div>
//             </div>


//         </>
//     );
// };

// export default Student;


const Student = () => {
  return (
    <div>
        <NavBar/>
<div className="text-[80px] text-center  pt-[100px] font-bold">
        <p>Coming Soon</p>
</div>
      
    </div>
  )
}

export default Student
