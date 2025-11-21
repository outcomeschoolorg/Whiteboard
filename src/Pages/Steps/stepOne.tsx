
export const stepOne = {
    id: 'welcome',
    type: 'step' as const,
    title: 'Step 1: Start Instructor Onboarding (Welcome)',
    component: () => (
        <>

            <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md  mb-8">
                <h2 className="text-xl font-semibold text-gray-800">{stepOne.title}</h2>
                <div className="text-gray-700 mt-4 leading-relaxed space-y-3" >
                    <p>Welcome to Outcome School, a movement built to equip underrepresented young people of color with life-changing technical and entrepreneurial skills.</p>
                    <p>Our instructors are more than teachers — they’re <strong>catalysts of transformation</strong>. By joining us, you join a mission that uplifts communities, inspires innovation, and opens doors of opportunity.</p>
                    <p>Let this handbook be your guide to understanding your role, our culture, and the digital tools that will support you.</p>
                    <p><strong>Contact:</strong> samson@outcomeschool.org</p>
                    <p className=" font-semibold text-[#5126BF] mt-8">Hello, volunteer! Thanks for checking out the teacher hub and supporting Outcome School students!</p>
                </div>
            
                <ul className="mt-4 list-disc list-inside text-gray-700 space-y-1">
                    <li className="flex items-start"><span className="text-[#5126BF] mr-3">✓</span> Read the guide carefully.</li>
                    <li className="flex items-start"><span className="text-[#5126BF] mr-3">✓</span> Mark as done before proceeding.</li>
                    <li className="flex items-start"><span className="text-[#5126BF] mr-3">✓</span> Progress is tracked automatically.</li>
                </ul>

            </div>


          

        </>
    ),
};