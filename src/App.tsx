import { Route, Routes } from 'react-router'
import { BrowserRouter as Router } from 'react-router-dom'
import Home from './Pages/Home'
import axios from 'axios'
import BaseUrl from './BaseUrl'
// import OnboardingHub from './Pages/onboarding/OnboardingHub'
import OnboardingLayout from './Pages/onboarding/OnboardingLayout'
import { steps } from './Pages/Instructor/Steps'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import AdminBlog from './Pages/Admin/AdminBlog'
import AdminEvent from './Pages/Admin/AdminEvent'
import AdminGuard from './Guard/AdminGuard'
import AdminOnly from './Guard/AdminOnly'
import StudentStepGuard from './Guard/StudentStepGuard'
import StudentProfile from './Pages/Student/StudentProfile'
import AdminManagement from './Pages/Admin/AdminManagement'
import AdminStudents from './Pages/Admin/AdminStudents'
import AdminInstructors from './Pages/Admin/AdminInstructors'
import StudentHome from './Pages/Student/StudentHome'
import StudentsWelcome from './Pages/Student/StudentsWelcome'
import UserGuard from './Guard/UserGuard'
import InstructorHome from './Pages/Instructor/InstructorHome'
import InstructorWelcome from './Pages/Instructor/InstructorWelcome'
import StudentGuard from './Guard/StudentGuard'
import StudentVideo from './Pages/Student/StudentVideo'
import StepOne from './Pages/Student/StudentSteps/StepOne'
import StepTwo from './Pages/Student/StudentSteps/StepsTwo'
import StepThree from './Pages/Student/StudentSteps/StepThree'
import StepFour from './Pages/Student/StudentSteps/StepFour'
import StepFive from './Pages/Student/StudentSteps/StepFive'
import StepSix from './Pages/Student/StudentSteps/StepSix'
import StepSeven from './Pages/Student/StudentSteps/StepSeven'
import StepEight from './Pages/Student/StudentSteps/StepEight'
import StepNine from './Pages/Student/StudentSteps/StepNine'
import StepTen from './Pages/Student/StudentSteps/StepTen'
import StepEleven from './Pages/Student/StudentSteps/StepEleven'
import StepTwelve from './Pages/Student/StudentSteps/StepTwelve'
import AdminVolunteer from './Pages/Admin/AdminVolunteer'
import EndStep from './Pages/Student/StudentSteps/EndStep'
import AdminCareerQuiz from './Pages/Admin/AdminCareerQuiz'
import AdminContact from './Pages/Admin/AdminContact'

// The login token only ever goes to our own API
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.url?.startsWith(BaseUrl)) {
    config.headers.set('Authorization', token);
  }
  return config;
})

const App = () => {
  return (

    <Router>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Signup />} />

        {/* <Route path="/onboarding" element={<OnboardingHub />} /> */}

        <Route element={<UserGuard />}>
          {/* Instructor Pages */}
          <Route path="instructor/home" element={<InstructorHome />} />
          <Route path="/instructor/welcome" element={<InstructorWelcome />} />

          {/* Onboarding - Nested Layout & Steps */}
          <Route element={<OnboardingLayout />}>
            {steps.map((step) => (
              <Route
                key={step.id}
                path={`/onboarding/${step.id}`}
                element={<step.component />}
              />
            ))}
          </Route>
        </Route>



        {/* admin */}
        <Route path="/admin" element={<AdminGuard />}>
          <Route path="admin-blog" element={<AdminBlog />} />
          <Route path="admin-event" element={<AdminEvent />} />
          <Route element={<AdminOnly />}>
            <Route path="management" element={<AdminManagement />} />
          </Route>
          <Route path="admin-students" element={<AdminStudents />} />
          <Route path="admin-instructors" element={<AdminInstructors />} />
          <Route path="volunteers" element={<AdminVolunteer />} />
          <Route path="career-quiz" element={<AdminCareerQuiz />} />
          <Route path="contact" element={<AdminContact />} />
        </Route>


        {/* student */}
        <Route path="/student" element={<StudentGuard />}>
        
        <Route path="welcome" element={<StudentsWelcome />} />
        <Route path="home" element={<StudentHome />} />
        <Route path="video" element={<StudentVideo />} />
        <Route path="profile" element={<StudentProfile />} />


        <Route element={<StudentStepGuard />}>
        <Route path="step-one" element={<StepOne />} />
        <Route path="step-two" element={<StepTwo />} />
        <Route path="step-three" element={<StepThree />} />
        <Route path="step-four" element={<StepFour />} />
        <Route path="step-five" element={<StepFive />} />
        <Route path="step-six" element={<StepSix />} />
        <Route path="step-seven" element={<StepSeven />} />
        <Route path="step-eight" element={<StepEight />} />
        <Route path="step-nine" element={<StepNine />} />
        <Route path="step-ten" element={<StepTen />} />
        <Route path="step-eleven" element={<StepEleven />} />
        <Route path="step-twelve" element={<StepTwelve />} />

        <Route path="end-step" element={<EndStep />} />
        </Route>
        </Route>







        <Route path="*" element={<Home />} />

      </Routes>
    </Router>
  )
}

export default App