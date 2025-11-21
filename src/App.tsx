import { Route, Routes } from 'react-router'
import { BrowserRouter as Router } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'
import DashBoard from './Pages/DashBoard'
import Signup from './Pages/Signup'
// import Onboarding from './Pages/Onboarding'
import axios from 'axios'
import OnboardingHub from './Pages/onboarding/OnboardingHub'
import OnboardingLayout from './Pages/onboarding/OnboardingLayout'
import { steps } from './Pages/Steps'
import Onboarding from './Pages/Onboarding'
// import { steps } from './pages/onboarding/steps';

axios.interceptors.request.use((value:any) => {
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
      <Route path="/dashboard" element={<DashBoard />} />
      <Route path="/onboard" element={<Onboarding />} />



<Route path="/onboarding" element={<OnboardingHub />} />

      {/* ALL ONBOARDING STEPS (with shared layout + Next/Back buttons) */}
      <Route element={<OnboardingLayout />}>
        {steps.map((step) => (
          <Route
            key={step.id}
            path={`/onboarding/${step.id}`}
            element={<step.component />}
          />
        ))}
      </Route>

      {/* Optional: Redirect root to onboarding */}
      <Route path="*" element={<OnboardingHub />} />






      </Routes>
      </Router>
  )
}

export default App