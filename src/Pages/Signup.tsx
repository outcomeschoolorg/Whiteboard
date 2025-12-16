// src/pages/Signup.tsx
import { useState } from 'react';
import { toast } from 'react-toastify';
import BaseUrl from '../BaseUrl'; // Adjust path if needed
import logo from '../assets/logo.png'


interface SignupResponse {
  status: boolean;
  message?: string;
  token?: string;
  user?: any;
}

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    role: '',
    education: '',
    job: '',
    hobbies: '',
    currentGoal: '',
    futureGoals: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    const required = ['fullName', 'email', 'username', 'password', 'role'];
    const missing = required.find(field => !formData[field as keyof typeof formData]?.trim());
    if (missing) {
      toast.error(`Please fill in ${missing.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(BaseUrl + 'userRegister', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data: SignupResponse = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Signup failed');
      }

      if (data.status) {
        toast.success('Account created successfully! Welcome!');
        localStorage.setItem('token', data.token || '');
       window.location.href = '/login';
      } else {
        throw new Error(data.message || 'Signup failed');
      }
    } catch (err: any) {
      toast.error(err.message || 'Something went wrong. Please try again.');
      setFormData(prev => ({ ...prev, password: '' })); // Clear password
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
            {/* Header */}
            <div className="text-center mb-10">
            <img src={logo} alt="logo" className='w-[25%] mx-auto' />
              {/* <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Create Your Account</h1> */}
              <p className="text-gray-600 mt-2 text-lg">
                Join <span className="font-bold text-xl text-[#5126BF]">Whiteboard</span> to start teaching and learning.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1 */}
              <div className="grid md:grid-cols-2 gap-6">
                <InputField
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </div>

              {/* Row 2 */}
              <div className="grid md:grid-cols-2 gap-6">
                <InputField
                  label="Username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="johndoe123"
                  required
                />
                <InputField
                  label="Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Role (Instructor/Student)
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5126BF] focus:border-transparent outline-none transition-all"
                >
                  <option value="">Select your role</option>
                  <option value="instructor">Instructor</option>
                  <option value="student">Student</option>
                  <option value="student">Admin</option>
                </select>
              </div>

              {/* Textarea Fields */}
              <TextareaField
                label="Educational Background"
                name="education"
                value={formData.education}
                onChange={handleChange}
                placeholder="e.g., Bachelor's in Computer Science"
              />
              <TextareaField
                label="Current Job & Position"
                name="job"
                value={formData.job}
                onChange={handleChange}
                placeholder="e.g., Software Engineer at Google"
              />
              <TextareaField
                label="Hobbies & Interests"
                name="hobbies"
                value={formData.hobbies}
                onChange={handleChange}
                placeholder="e.g., Coding, Reading, Hiking"
              />
              <TextareaField
                label="Current Goal"
                name="currentGoal"
                value={formData.currentGoal}
                onChange={handleChange}
                placeholder="e.g., Master React in 3 months"
              />
              <TextareaField
                label="Future Goals"
                name="futureGoals"
                value={formData.futureGoals}
                onChange={handleChange}
                placeholder="e.g., Become a full-stack developer"
              />

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#5126BF] text-white font-semibold py-4 rounded-lg hover:bg-[#3f1a9e] transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 text-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            {/* Footer */}
            <p className="text-center text-sm text-gray-600 mt-6">
              Already have an account?{' '}
              <a href="/login" className="text-[#5126BF] font-medium hover:underline">
                Sign in
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

// Reusable Input Component
const InputField = ({ label, ...props }: any) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    <input
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5126BF] focus:border-transparent outline-none transition-all"
      {...props}
    />
  </div>
);

// Reusable Textarea Component
const TextareaField = ({ label, ...props }: any) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    <textarea
      rows={3}
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5126BF] focus:border-transparent outline-none transition-all resize-none"
      {...props}
    />
  </div>
);

export default Signup;