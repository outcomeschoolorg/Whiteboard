
export const stepFive = {
    id: 'Community',
    type: 'step' as const,
    title: 'Step 5: Community Guidelines, Availability, Dropout Policy, and Volunteer Rights',
    component: () => (
        <>

            <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md  mb-8">
                <h2 className="text-xl font-semibold text-gray-800">{stepFive.title}</h2>
                <div className="text-gray-700 mt-4 leading-relaxed space-y-3" >
                    <p>
                        Outcome School maintains a safe learning environment online and offline. Volunteers uphold respect and professionalism.
                    </p>
                    <p>
                        <b>If you cannot teach:</b>  <br />
                        1+ week notice → substitute via Slack; 2 days → notify team & Outcome staff.
                    </p>

                    <p>
                        <b>If withdrawing::</b> <br />
                        Notify Outcome, inform team, request volunteering proof, fill exit form.
                    </p>

                    <p>
                        <b>Volunteer Rights:</b> <br />
                        Impact, inclusion, growth, recognition, recommendations, and support always available.
                    </p>

                    <p>
                        Outcome School aims to be a safe learning environment for all...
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