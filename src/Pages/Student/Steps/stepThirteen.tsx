
export const stepThirteen = {
    id: 'ai',
    type: 'step' as const,
    title: 'Step 13: AI Usage at Outcome School',
    component: () => (
        <>

            <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md  mb-8">
                <h2 className="text-xl font-semibold text-gray-800">{stepThirteen.title}</h2>
                <div className="text-gray-700 mt-4 leading-relaxed space-y-3" >
                   
                    <p>
                        Students may not use AI note-taking tools during live sessions. We integrate AI responsibly: to enhance learning, not replace it.
                    </p>
                    <p>
                        Workshops help instructors reflect on AI use, plan lessons, design AI-resistant materials, and recognize overuse patterns.
                    </p>
                    <p>
                        AI should enhance critical thinking — not erase it.
                    </p>
                    <p>
                        AI is now a powerful part of how professionals learn and create. We expect students to use AI responsibly...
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