import { SUPPORT_EMAIL } from "../../../roles";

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
                  <a href={`mailto:${SUPPORT_EMAIL}?subject=Help%20Desk`} className="text-[#5126BF] ml-5 font-medium hover:underline">
                    Help Desk
                  </a>
                </li>
                <li className="flex items-center  p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                  <span>Policies -</span>
                  <a href={`mailto:${SUPPORT_EMAIL}?subject=Student%20Success%20Team`} className="text-[#5126BF] ml-5 font-medium hover:underline">
                    Student Success Team
                  </a>
                </li>
                <li className="flex items-center  p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                  <span>Well being - </span>
                  <a href={`mailto:${SUPPORT_EMAIL}?subject=Community%20Support`} className="text-[#5126BF] ml-5 font-medium hover:underline">
                    Community Support
                  </a>
                </li>
              </ul>
            </div>




        </>
    ),
};