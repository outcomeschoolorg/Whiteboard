
export const stepTwelve = {
    id: 'Setup',
    type: 'step' as const,
    title: 'Step 12: Self-Onboarding — Tools Setup and Volunteer Agreement',
    component: () => (
        <>

            <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md  mb-8">
                <h2 className="text-xl font-semibold text-gray-800">{stepTwelve.title}</h2>
                <div className="text-gray-700 mt-4 leading-relaxed space-y-3" >
                   
                    <p>
                        If you are a returning instructor, you may skip this step. 
                        </p>
                        <p>
                        Please set up Slack, Google Calendar, Zoom, Google Classroom, and Course Sheet...
                    </p>

                    <ul className="mt-4 list-disc list-inside text-gray-700 space-y-1">
                    <li>Read the guide carefully. </li>
                    <li>Mark as done before proceeding to the next step</li>
                    <li> Progress is tracked automatically.</li>
                    
                </ul>
                   
                
                
                </div>

            </div>




        </>
    ),
};