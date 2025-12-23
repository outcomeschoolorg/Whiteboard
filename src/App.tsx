import { Route, Routes } from 'react-router'
import { BrowserRouter as Router } from 'react-router-dom'
import Home from './Pages/Home'
import axios from 'axios'
// import OnboardingHub from './Pages/onboarding/OnboardingHub'
import OnboardingLayout from './Pages/onboarding/OnboardingLayout'
import { steps } from './Pages/Instructor/Steps'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import AdminBlog from './Pages/Admin/AdminBlog'
import AdminEvent from './Pages/Admin/AdminEvent'
import AdminGuard from './Guard/AdminGuard'
import AdminManagement from './Pages/Admin/AdminManagement'
import AdminStudents from './Pages/Admin/AdminStudents'
import AdminInstructors from './Pages/Admin/AdminInstructors'
import StudentHome from './Pages/Student/StudentHome'
import StudentsWelcome from './Pages/Student/StudentsWelcome'
import UserGuard from './Guard/UserGuard'
import InstructorHome from './Pages/Instructor/InstructorHome'
import InstructorWelcome from './Pages/Instructor/InstructorWelcome'

axios.interceptors.request.use((value: any) => {
  value.headers = {
    "Authorization": localStorage.token
  };
  return value;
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
          <Route path="management" element={<AdminManagement />} />
          <Route path="admin-students" element={<AdminStudents />} />
          <Route path="admin-instructors" element={<AdminInstructors />} />
        </Route>


        {/* student */}
        <Route path="/student/home" element={<StudentHome />} />
        <Route path="/student/welcome" element={<StudentsWelcome />} />








        <Route path="*" element={<Home />} />

      </Routes>
    </Router>
  )
}

export default App