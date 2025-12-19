
export const stepFour = {
    id: 'Instructor',
    type: 'step' as const,
    title: 'Step 4: Instructor Expectations',
    component: () => (
        <>

            <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md  mb-8">
                <h2 className="text-xl font-semibold text-gray-800">{stepFour.title}</h2>
                <div className="text-gray-700 mt-4 leading-relaxed space-y-3" >
                    <p>
                        Each course has 6–8 teachers (regular) or 12–15 (bootcamp). You are never alone. Teamwork and communication are essential.
                    </p>
                    <p>
                        <b>Commitments:</b>  <br />
                        Active participation, time commitment (4 hrs/week), ownership of 2 sessions, team involvement, collaboration, inclusivity.
                    </p>

                    <p>
                        <b>Benefits:</b> <br />
                        Pedagogical design, communication, organization, cultural intelligence, technical confidence, leadership growth, social impact.
                    </p>

                    <p>
                        Our students come from diverse backgrounds and life situations..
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