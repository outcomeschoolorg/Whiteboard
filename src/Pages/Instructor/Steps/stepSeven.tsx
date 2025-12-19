
export const stepSeven = {
    id: 'Tools',
    type: 'step' as const,
    title: 'Step 7: Tools & Platforms — Slack Communication and Post-Class Slackbot Check-In',
    component: () => (
        <>

            <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md  mb-8">
                <h2 className="text-xl font-semibold text-gray-800">{stepSeven.title}</h2>
                <div className="text-gray-700 mt-4 leading-relaxed space-y-3" >
                    {/* <p>
                        Slack is our main platform for teamwork.
                    </p>
                    <p>
                        <b>Channels:</b>  <br />
                        Teaching Team, Student Class, Community. After every class, a Slackbot check-in prompts reflections for smooth handover. Stay active, collaborative, and empathetic.
                    </p> */}
                    <p>
                        We use Slack as our primary communication platform—both with your teaching team and with students.
                    </p>
                    <p>
                        You’ll automatically be added to your teaching team channel and your student channel. Additionally, you're welcome to join our community channels  to stay updated on local events and news.
                    </p>
                    <p>
                        Please make sure to check Slack regularly during the semester and use it to communicate with your team—especially if you’re unable to make it to a session.
                    </p>
                    <p>
                        We encourage you to not only use Slack for logistics or emergencies, but also to share materials, ideas, and good vibes with your team. A supportive and communicative environment makes a big difference!
                    </p>
                    <p>
                        <b>Important : Post-Class Slackbot Check-In</b>
                    </p>
                    <p>
                        After every session, a Slackbot will be released in your teaching channel. One designated team member should fill it in to ensure a smooth handover for the next session.
                    </p>
                    <p>
                        The Slackbot will ask :  <br />
                        <ul className="mt-4 list-disc  text-gray-700 space-y-1 ml-5">
                            <li className=""> How was the session? (What went well? Any ideas for improvement?)</li>
                            <li className="">Any follow-ups needed for the next session?</li>
                            <li className="">Did the team you supported have any recurring questions?</li>
                            <li className="">Anything else to share?</li>
                            <li className="">Additional feedback</li>
                        </ul>
                    </p>
                    <p>
                        <b>Note : </b>
                        This is really important to help the next team come prepared. Be empathetic—imagine stepping into a class without knowing what happened before!
                    </p>



                </div>

               

            </div>




        </>
    ),
};