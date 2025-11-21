
export const stepThree = {
    id: 'student',
    type: 'step' as const,
    title: 'Step 3: Our Students',
    component: () => (
        <>

            <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md  mb-8">
                <h2 className="text-xl font-semibold text-gray-800">{stepThree.title}</h2>
                <div className="text-gray-700 mt-4 leading-relaxed space-y-3" >
                    <p>
                        Our students come from many walks of life: people of color, minorities, immigrants, and first-generation students. Average age ≈ 25 years old. Employment status: 40% underemployed, 35% unemployed, 25% students
                    </p>

                    <p>
                        They join Outcome to start tech careers or launch ventures, each with different learning speeds, experiences, and responsibilities.
                    </p>

                    <p>
                        Engagement looks different, but commitment is real.
                        Our students come from diverse backgrounds and life situations...
                    </p>

                    <p>
                        Carefully follow each step as described in the manual.
                    </p>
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