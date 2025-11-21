import { Link } from "react-router-dom";

export const stepEleven = {
    id: 'Class',
    type: 'step' as const,
    title: 'Step 11: Class Engagement Tools',
    component: () => (
        <>

            <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md  mb-8">
                <h2 className="text-xl font-semibold text-gray-800">{stepEleven.title}</h2>
                <div className="text-gray-700 mt-4 leading-relaxed space-y-3" >
                    <p>
We provide additional tools that you can use to engage students more in your sessions! At Outcome, we like to use the following tools and icebreakers:
Mentimeter (Interactive Polls)
                    </p>
                    <p>
Create live polls, word clouds, and Q&A
                    </p>

                    <p>
Perfect for:
                    </p>

                    <p>
                        <b>Icebreakers: </b> <br/>
 Ask students about their expectations or background knowledge.
                    </p>
                    <p>
                        <b>Quick polls: </b>
                         Check understanding of a topic in real-time.
                        </p>
                    <p>
                        <b>Exit tickets: </b>
                         Gather feedback at the end of a session.
                    </p>
                    <p>
                        Login credentials in teachers' Slack channel
                    </p>
                    <p>
                        <Link to='https://www.mentimeter.com/de-DE' className="hover:underline text-blue-700 hover:underline">Mentimeter.com</Link>
                    </p>
                   
                <p><b>Kahoot (Learning Games) </b></p>
                <ul className="mt-4 list-disc list-inside text-gray-700 space-y-1">
                    <li >Quiz-based learning with competitive elements. </li>
                    <li >Perfect for Revision & Recaps - You create a quiz, and students participate live in class via browser or cell phone.</li>
                    <li > Login credentials in teachers' Slack channel.</li>
                    <li > <Link to='https://kahoot.com/' className="text-blue-700 hover:underline">Kahoot.com</Link></li>
                </ul>
                <p><b>Icebreaker Ideas</b></p>
                    <p>
                        You can use quick icebreakers at the start of your sessions to energize participants, build connections, and create an engaging and interactive learning environment. Here is a list of icebreakers. They shouldn't take more than 5 minutes to run.
                    </p>
                    <p>
                        1. Two Truths and a Lie <br/>
                        <b>Description: </b>  Participants share three statements about themselves—two true and one false. The group has to guess which one is the lie. <br/>

                        <b>How to Run: </b>  Use breakout rooms for smaller groups or let everyone participate in the main room. <br/>

                        <b>Objective: </b> Participants get to know each other in a fun way. <br/> 
                    </p>

                    <p>
                        2. Virtual Scavenger Hunt <br/>
                        <b>Description: </b>  Give participants a list of items to find in their home within 1-2 minutes (e.g., something red, something that makes noise). <br/>

                        <b>How to Run: </b>   Ask them to bring the items back to the camera and share a quick story about one of them. <br/>

                        <b>Objective: </b> The activity is an energizer. <br/> 
                    </p>
                    <p>
                       3. Emoji Reactions <br/>
                        <b>Description: </b>  Pose a question or statement (e.g., "How are you feeling about today’s session?") and ask participants to respond using emojis only. <br/>

                        <b>How to Run: </b> Use the chat in Zoom. <br/>

                        <b>Objective: </b>  It is an easy way for participants to share how they are doing. <br/> 
                    </p>

                    <p><b>More Resources</b></p>

                    <Link to='https://howspace.com/blog/13-online-icebreakers-energizer-activities-and-games-to-make-your-next-workshop-more-engaging/' className="text-blue-700 hover:underline">13 online icebreakers</Link> <br/>
                    <Link to='https://blog.slido.com/virtual-icebreakers/' className="text-blue-700 hover:underline">Ice breakers using slido</Link> <br/>
                    <Link to='https://kahoot.com/blog/2024/05/28/energizing-icebreakers-for-meetings-presentations/' className="text-blue-700 hover:underline">Ice breakers in Kahoot</Link> <br/>
                
                
                </div>

            </div>




        </>
    ),
};