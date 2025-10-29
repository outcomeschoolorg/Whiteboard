import { Route, Routes } from 'react-router'
import { BrowserRouter as Router } from 'react-router-dom'
import Home from './Pages/Home'
import Student from './Pages/Student'
import Login from './Pages/Login'
import DashBoard from './Pages/DashBoard'
import Signup from './Pages/Signup'
import Onboarding from './Pages/Onboarding'

const App = () => {
  return (

    <Router>
    <Routes>

      <Route path="/" element={<Home />} />
      <Route path="/student" element={<Student />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Signup />} />
      <Route path="/dashboard" element={<DashBoard />} />
      <Route path="/onboarding" element={<Onboarding />} />

      </Routes>
      </Router>
  )
}

export default App