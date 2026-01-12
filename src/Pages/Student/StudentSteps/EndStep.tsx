import { Link } from "react-router-dom";
import StudentWelcomeNav from "../StudentWelcomeNav";

const EndStep = () => {
    return (
        <>
            <StudentWelcomeNav />

            <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-6">
                <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-12">

                    <h1 className="text-4xl md:text-5xl font-bold text-indigo-800 mb-6">
                        Let's Begin.
                    </h1>

                    <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                        Your onboarding is complete. Here are your first steps to dive into the community.
                    </p>

                    <div className="space-y-6 text-lg text-gray-600 mb-10">


                        <p className="font-medium text-indigo-700">
                            What happens next?
                        </p>

                        <ul className="list-disc list-inside text-left ml-5 mx-auto space-y-3">
                            <li>Join your assigned channel on Slack.</li>
                            <li>Introduce yourself to your peers and instructors.</li>
                            <li>Log in and explore Google Classroom for course materials.</li>
                            <li>Ensure all your required tools are installed and ready.</li>
                        </ul>
                    </div>

                    <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 mb-10">
                        <p className="text-indigo-800 font-medium">
                            Questions? We are here to help you. <br /> <br />
                            Contact :
                            <Link to="mailto: info@outcomeschool.org " className="ml-3 text-decoration-none  text-[18px] cursor-pointer mb-2">
                                info@outcomeschool.org
                            </Link>
                        </p>
                    </div>


                </div>
            </div>
        </>
    );
};

export default EndStep;