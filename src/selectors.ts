export interface User {
  _id: string;
  fullName?: string;
  email?: string;
  role?: string;
  education?: string;
  job?: string;
  hobbies?: string;
  currentGoal?: string;
  futureGoals?: string;
}

export const selectAdmin = (s: { loginAdmin: { loginAdmin: Partial<User> } }) => s.loginAdmin.loginAdmin;
export const selectStudent = (s: { loginStudent: { loginStudent: Partial<User> } }) => s.loginStudent.loginStudent;
export const selectInstructor = (s: { login: { loginUser: Partial<User> } }) => s.login.loginUser;
