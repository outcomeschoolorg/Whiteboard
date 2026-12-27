import { useSelector } from "react-redux";
import { selectStudent } from "../../selectors";
import StudentNavBar from "./StudentNav";

const StudentProfile = () => {
  const user = useSelector(selectStudent);
  const rows = [
    ["Full Name", user.fullName],
    ["Email", user.email],
    ["Educational Background", user.education],
    ["Current Job & Position", user.job],
    ["Hobbies & Interests", user.hobbies],
    ["Current Goal", user.currentGoal],
    ["Future Goals", user.futureGoals],
  ];

  return (
    <>
      <StudentNavBar />
      <div className="container mx-auto px-6 py-12 max-w-3xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">My Profile</h1>
        <dl className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm font-medium text-gray-500">{label}</dt>
              <dd className="text-lg text-gray-800 break-words">{value || "Not provided"}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
};

export default StudentProfile;
