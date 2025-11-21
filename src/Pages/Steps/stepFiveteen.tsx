
export const stepFifteen = {
    id: 'programs',
    type: 'courses' as const,
    title: 'Explore available programs',
    component: () => (
        <>

            <div className=" p-6 rounded-md  mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Courses</h2>
                
                 <p className="text-gray-600 mb-14"> Explore available programs </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="border border-gray-300 p-5 rounded-lg text-center hover:shadow-md transition">
                  <p className="font-medium">HTML & CSS</p>
                </div>
                <div className="border border-gray-300 p-5 rounded-lg text-center hover:shadow-md transition">
                  <p className="font-medium">Python Foundations</p>
                </div>
                <div className="border border-gray-300 p-5 rounded-lg text-center hover:shadow-md transition">
                  <p className="font-medium">UX/UI Bootcamp</p>
                </div>
                <div className="border border-gray-300 p-5 rounded-lg text-center hover:shadow-md transition">
                  <p className="font-medium">Data & AI Fundamentals</p>
                </div>
              </div>

            </div>




        </>
    ),
};