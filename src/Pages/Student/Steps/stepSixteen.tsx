import { Link } from "react-router-dom";

export const stepSixteen = {
    id: 'support',
    type: 'help' as const,
    title: 'Find answers or reach our support team',
    component: () => (
        <>

          <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Get Help</h2>
              <p className="text-gray-600 mb-6">Find answers or reach our support team.</p>

              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center  p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                  <span>Technical issues -</span>
                  <Link to="/help" className="text-[#5126BF] ml-5 font-medium hover:underline">
                    Help Desk
                  </Link>
                </li>
                <li className="flex items-center  p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                  <span>Policies -</span>
                  <Link to="/team" className="text-[#5126BF] ml-5  font-medium hover:underline">
                    Student Success Team
                  </Link>
                </li>
                <li className="flex items-center  p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                  <span>Well being - </span>
                  <Link to="/support" className="text-[#5126BF] ml-5  font-medium hover:underline">
                    Community Support
                  </Link>
                </li>
              </ul>
            </div>




        </>
    ),
};