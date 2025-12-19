
export const stepTwo = {
    id: 'vision',
    type: 'step' as const,
    title: 'Step 2: Vision, Mission, Goals, and Founding Values',
    component: () => (

        <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md  mb-8">
            <h2 className="text-xl font-semibold text-gray-800">{stepTwo.title}</h2>
            <div className="text-gray-700 mt-4 leading-relaxed space-y-3" >

                <p><b>Vision:</b> <br />
                    Outcome School empowers underrepresented young people of color through technology and entrepreneurship — building not just resumes and products, but bridges and ecosystems.
                </p>

                <p><b>Mission:</b> <br />
                    To upskill young people from less privileged backgrounds so they can drive innovation, create solutions, and uplift their communities.
                </p>

                <p><b>Resilience over Rigidity:</b> <br />
                    Setbacks become data. Failure becomes feedback. Growth is adaptive, not reactive.
                </p>

                <p><b>Goals:</b> <br />
                    To transform learners into innovators, problem-solvers, and community builders whose impact ripples through tech sectors and beyond.
                </p>

                <p><b>Founding Values:</b> <br />
                    Dedication | Determination | Esteem | Grit | Transparency.
                </p>

                <p>
                    Outcome School is designed to be a catalyst, not just for skill acquisition, but for transformation. These core principles guide every class, decision, and interaction.
                </p>
            </div>

            <ul className="mt-4 list-disc list-inside text-gray-700 space-y-1">
                <li className="flex items-start">
                    <span className="text-[#5126BF] mr-3">✓</span>Read and reflect on our Vision, Mission, Goals, and Values..</li>
                <li className="flex items-start"><span className="text-[#5126BF] mr-3">✓</span>Consider how you’ll embody these in your teaching.</li>
                <li className="flex items-start"><span className="text-[#5126BF] mr-3">✓</span> Mark as done before proceeding to the next step.</li>
                <li className="flex items-start"><span className="text-[#5126BF] mr-3">✓</span> Progress is tracked automatically.</li>
            </ul>

        </div>
    ),
};