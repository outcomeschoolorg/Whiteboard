// src/pages/Onboarding.tsx
import React, { useState } from "react";
import NavBar from "../Component/NavBar";
import { Link } from "react-router-dom";

type Step = {
  title: string;
  instruction: string;
  description: string;
  bullets?: string[];
  type: "step" | "courses" | "help";
};

const steps: Step[] = [
  // === ONBOARDING STEPS ===
  {
    type: "step",
    title: "Step 1: Start Instructor Onboarding (Welcome)",
    instruction: "Welcome to Outcome School, a movement built to equip underrepresented young people of color with life-changing technical and entrepreneurial skills. Our instructors are more than teachers — they’re catalysts of transformation. By joining us, you join a mission that uplifts communities, inspires innovation, and opens doors of opportunity. Let this handbook be your guide to understanding your role, our culture, and the digital tools that will support you. Contact: samson@outcomeschool.org.<br/>                                             Hello, volunteer! Thanks for checking out the teacher hub and supporting Outcome School students!",
    description: "Instructor onboarding process.",
    bullets: [
      "Read the guide carefully.",
      "Mark as done before proceeding to the next step.",
      "Progress is tracked automatically.",
    ],
  },
{
  type: "step",
  title: "Step 2: Vision, Mission, Goals, and Founding Values",
  instruction: `
    <strong>Vision:</strong><br/>
    Outcome School empowers underrepresented young people of color through technology and entrepreneurship — building not just resumes and products, but bridges and ecosystems.<br/><br/>

    <strong>Mission:</strong><br/>
    To upskill young people from less privileged backgrounds so they can drive innovation, create solutions, and uplift their communities.<br/><br/>

    <strong>Resilience over Rigidity:</strong> Setbacks become data. Failure becomes feedback. Growth is adaptive, not reactive.<br/><br/>

    <strong>Goals:</strong><br/>
    To transform learners into innovators, problem-solvers, and community builders whose impact ripples through tech sectors and beyond.<br/><br/>

    <strong>Founding Values:</strong><br/>
    <em>Dedication | Determination | Esteem | Grit | Transparency</em>
  `.trim(),
  description: "Outcome School is designed to be a catalyst, not just for skill acquisition, but for transformation. These core principles guide every class, decision, and interaction.",
  bullets: [
    "Read and reflect on our Vision, Mission, Goals, and Values.",
    "Consider how you’ll embody these in your teaching.",
    "Mark as done before proceeding to the next step.",
    "Progress is tracked automatically."
  ],
},
  {
    type: "step",
    title: "Step 3: Our Students",
     instruction: "Our students come from many walks of life: people of color, minorities, immigrants, and first-generation students. Average age ≈ 25 years old. Employment status: 40% underemployed, 35% unemployed, 25% students. They join Outcome to start tech careers or launch ventures, each with different learning speeds, experiences, and responsibilities. Engagement looks different, but commitment is real.  <br/> Our students come from diverse backgrounds and life situations...",
     description: "Carefully follow each step as described in the manual.",
     bullets: [
       "Read the guide carefully.",
      "Mark as done before proceeding to the next step.",
      "Progress is tracked automatically."
    ],
  },
  {
    type: "step",
    title: "Step 4: Instructor Expectations",
    instruction: " Each course has 6–8 teachers (regular) or 12–15 (bootcamp). You are never alone. Teamwork and communication are essential. <br/><br/>                                                      <strong>Commitments:</strong> Active participation, time commitment (4 hrs/week), ownership of 2 sessions, team involvement, collaboration, inclusivity. <br/><br/>                                                      <strong> Benefits:</strong> Pedagogical design, communication, organization, cultural intelligence, technical confidence, leadership growth, social impact. <br/><br/> Our students come from diverse backgrounds and life situations...",
    description: "You won’t be teaching alone. Depending on the course, you’ll be part of a teaching team...",
    bullets: [
      "Read the guide carefully.",
      "Mark as done before proceeding to the next step.",
      "Progress is tracked automatically."
    ],
  },
  {
    type: "step",
    title: "Step 5: Community Guidelines, Availability, Dropout Policy, and Volunteer Rights",
    instruction: "Outcome School maintains a safe learning environment online and offline. Volunteers uphold respect and professionalism. <br/><br/>                                                                            <strong> If you cannot teach:</strong> 1+ week notice → substitute via Slack; 2 days → notify team & Outcome staff.<br/><br/>                                                                                        <strong>If withdrawing:</strong> Notify Outcome, inform team, request volunteering proof, fill exit form. <br/><br/>                                           <strong>Volunteer Rights:</strong> Impact, inclusion, growth, recognition, recommendations, and support always available.<br/>",
    description: "Outcome School aims to be a safe learning environment for all...",
    bullets: [
      "Read the guide carefully.",
      "Mark as done before proceeding to the next step.",
      "Progress is tracked automatically."
    ],
  },
  {
    type: "step",
    title: "Step 6: Tools & Platforms — Course Sheet",
    instruction: " <strong>Purpose :</strong> Organize courses, assign availability, and track feedback. Availability codes: Lead | Assist | Not available. Bootcamps include feedback tabs. Update Sheet promptly if your status changes.",
    description: "We use the Course Sheet to organize the course. Volunteers indicate their availability...                                                                                    <br/> <b>Link: </b> The link to your Course Sheet is pinned in Slack                                <br/> <b>Course Management: </b> We use the Course Sheet to organize the course.                    <br/> <b>Availability & Ownership: </b> Volunteers assign themselves to the session. They show when they are available to teach.",
   
  },
  // {
  //   type: "step",
  //   title: "Step 6: Tools & Platforms — Course Sheet",
  //   instruction: " <strong>Purpose :</strong> Organize courses, assign availability, and track feedback. Availability codes: Lead | Assist | Not available. Bootcamps include feedback tabs. Update Sheet promptly if your status changes.",
  //   description: "We use the Course Sheet to organize the course. Volunteers indicate their availability...",
  //   bullets: [
  //     "Read the guide carefully.",
  //     "Mark as done before proceeding to the next step.",
  //     "Progress is tracked automatically."
  //   ],
  // },
  {
    type: "step",
    title: "Step 7: Tools & Platforms — Slack Communication and Post-Class Slackbot Check-In",
    instruction: " Slack is our main platform for teamwork. Channels: Teaching Team, Student Class, Community. After every class, a Slackbot check-in prompts reflections for smooth handover. Stay active, collaborative, and empathetic.",
    description: "Slack is our primary communication platform...",
    bullets: [
      "Read the guide carefully.",
      "Mark as done before proceeding to the next step.",
      "Progress is tracked automatically."
    ],
  },
  {
    type: "step",
    title: "Step 8: Tools & Platforms — Zoom Setup, Host Controls, and Recording Procedures",
      instruction: "Install the app, use the semester link, and join 45 minutes early. Claim host via key in Slack, make co-hosts, and record Input/Q&A; sessions only. Breakout rooms: assign manually or automatically. Recordings are saved to shared Drive.",
      description: "Zoom is our video conferencing tool for the classes...",
      bullets: [
        "Read the guide carefully.",
        "Mark as done before proceeding to the next step.",
      "Progress is tracked automatically."
    ],
  },
  {
    type: "step",
    title: "Step 9: Tools & Platforms — Attendance Tracker",
    instruction: "Who: Teaching assistant. When: 20 min into class. Students must attend ≥80% of sessions to earn certificates. Status: 100% Present, 50% Excused/Late, 0% Absent. Cameras must remain on unless connection issues are reported.",
    description: "The teaching assistant tracks attendance every regular class...",
    bullets: [
      "Read the guide carefully.",
      "Mark as done before proceeding to the next step.",
      "Progress is tracked automatically."
    ],
  },
  {
    type: "step",
    title: "Step 10: Tools & Platforms — Google Classroom",
    instruction: "Used to share materials, review projects, and manage session calendar. Upload via Classroom, Create, Publish. Review student work via Grades tab. If not invited, check spam or contact Outcome team. <br/>The teaching assistant tracks attendance every regular class...",
    description: "We use Google Classroom to share material and review projects...",
    bullets: [
      "Read the guide carefully.",
      "Mark as done before proceeding to the next step.",
      "Progress is tracked automatically."
    ],
  },
  {
    type: "step",
    title: "Step 11: Tools & Platforms — Class Engagement Tools",
    instruction: "Mentimeter : polls & Q&A ; | Kahoot: gamified quizzes. Quick icebreakers: Two Truth & a lie, Scavenger Hunt, Emoji Reactions. Resources: Menti, Kahoot, Slido.",
    description: "Outcome School uses Mentimeter and Kahoot to increase engagement...",
    bullets: [
      "Read the guide carefully.",
      "Mark as done before proceeding to the next step.",
      "Progress is tracked automatically."
    ],
  },
  {
    type: "step",
    title: "Step 12: Self-Onboarding — Tools Setup and Volunteer Agreement",
    instruction: "",
    description: "If you are a returning instructor, you may skip this step. Please set up Slack, Google Calendar, Zoom, Google Classroom, and Course Sheet...",
    bullets: [
      "Read the guide carefully.",
      "Mark as done before proceeding to the next step.",
      "Progress is tracked automatically."
    ],
  },
  {
    type: "step",
    title: "Step 13: AI Usage at Outcome School",
    instruction: "Students may not use AI note-taking tools during live sessions. We integrate AI responsibly: to enhance learning, not replace it. Workshops help instructors reflect on AI use, plan lessons, design AI-resistant materials, and recognize overuse patterns. AI should enhance critical thinking — not erase it.",
    description: "AI is now a powerful part of how professionals learn and create. We expect students to use AI responsibly...",
    bullets: [
      "Read the guide carefully.",
      "Mark as done before proceeding to the next step.",
      "Progress is tracked automatically"
    ],
  },
  {
    type: "step",
    title: "Step 14: Instructor Hub",
    description: "Access your teaching tools and resources.",
    instruction: "",
    bullets: [
      "• Lesson plans, slides, rubrics.",
      "• Attendance tracker, Google Classroom, Slack links.",
      "• Incident reporting and retro templates",
    ],
  },
  
  {
    type: "courses",
    instruction: "",
    title: "Courses",
    description: "Explore available programs.",
  },
  // === HELP SECTION (LAST) ===
  {
    type: "help",
    title: "Get Help",
    instruction: "",
    description: "Find answers or reach our support team.",
  },
];

const DashBoard: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = steps.length;
  const progress = Math.round(((currentStep + 1) / totalSteps) * 100);

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const current = steps[currentStep];

  return (
    <>
      <NavBar />

      <div className="bg-white min-h-screen">
        <div className="container mx-auto w-[80%] py-12">

          {/* Header */}
          <h1 className="text-4xl md:text-5xl font-semibold mb-8 text-gray-800">
            Onboarding Guide
          </h1>

          {/* Progress Bar */}
          <div className="mb-8">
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

          {/* === STEP CARD === */}
          {current.type === "step" && (
            <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md shadow-sm mb-8">
              <h2 className="text-xl font-semibold text-gray-800">{current.title}</h2>
              <div 
  className="text-gray-700 mt-4 leading-relaxed space-y-3"
  dangerouslySetInnerHTML={{ __html: current.instruction }}
/>
<div 
  className="text-gray-700 mt-4 leading-relaxed space-y-3"
  dangerouslySetInnerHTML={{ __html: current.description }}
/>

              {current.bullets && current.bullets.length > 0 && (
                <ul className="mt-4 list-disc list-inside text-gray-700 space-y-1">
                  {current.bullets.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* === COURSES SECTION === */}
          {current.type === "courses" && (
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">{current.title}</h2>
              {/* <p className="text-gray-600 mb-6">{current.instruction}</p> */}
              <p className="text-gray-600 mb-6">{current.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="border border-gray-300 p-5 rounded-lg text-center hover:shadow-md transition">
                  <p className="font-medium">HTML & CSS</p>
                </div>
                <div className="border border-gray-300 p-5 rounded-lg text-center hover:shadow-md transition">
                  <p className="font-medium">Python Foundations</p>
                </div>
                <div className="border border-gray-300 p-5 rounded-lg text-center hover:shadow-md transition">
                  <p className="font-medium">UX/UI Bootcamp</p>
                </div>
                <div className="border border-gray-300 p-5 rounded-lg text-center hover:shadow-md transition">
                  <p className="font-medium">Data & AI Fundamentals</p>
                </div>
              </div>
            </div>
          )}

          {/* === HELP SECTION (LAST) === */}
          {current.type === "help" && (
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">{current.title}</h2>
              <p className="text-gray-600 mb-6">{current.description}</p>

              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center  p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                  <span>Technical issues -</span>
                  <Link to="/help" className="text-[#5126BF] ml-5 font-medium hover:underline">
                    Help Desk
                  </Link>
                </li>
                <li className="flex items-center  p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                  <span>Policies -</span>
                  <Link to="/help" className="text-[#5126BF] ml-5  font-medium hover:underline">
                    Student Success Team
                  </Link>
                </li>
                <li className="flex items-center  p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                  <span>Wellbeing - </span>
                  <Link to="/help" className="text-[#5126BF] ml-5  font-medium hover:underline">
                    Community Support
                  </Link>
                </li>
              </ul>
            </div>
          )}

          {/* === NAVIGATION === */}
          <div className="flex items-center justify-between mt-10">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className={`px-5 py-3 rounded-md font-medium transition ${
                currentStep === 0
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
            >
              Back
            </button>

            <span className="text-gray-700 font-medium">
              Step {currentStep + 1} of {totalSteps}
            </span>

            <button
              onClick={handleNext}
              disabled={currentStep === totalSteps - 1}
              className={`px-5 py-3 rounded-md font-medium transition ${
                currentStep === totalSteps - 1
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-[#5126BF] text-white hover:bg-[#3f1a9e]"
              }`}
            >
              {currentStep === totalSteps - 1 ? "Finish" : "Next"}
            </button>
          </div>
        </div>
      </div>

      
    </>
  );
};

export default DashBoard;
