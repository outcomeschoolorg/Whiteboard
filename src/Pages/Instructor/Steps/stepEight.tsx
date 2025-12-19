import { Link } from "react-router-dom";


export const stepEight = {
    id: 'platforms',
    type: 'step' as const,
    title: 'Step 8: Tools & Platforms — Zoom Setup, Host Controls, and Recording Procedures',
    component: () => (
        <>

            <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md  mb-8">
                <h2 className="text-xl font-semibold text-gray-800">{stepEight.title}</h2>
                <div className="text-gray-700 mt-4 leading-relaxed space-y-3" >
                    <p>
                        Install the app, use the semester link, and join 45 minutes early. Claim host via key in Slack, make co-hosts, and record Input/Q&A; sessions only. Breakout rooms: assign manually or automatically. Recordings are saved to shared Drive.
                    </p>
                    <p>
                        Zoom is our video conferencing tool for the classes...
                    </p>
                    <p>
                        <b>Zoom Link : </b> You find it pinned in Slack. The Zoom link is the same for the whole semester.
                    </p>
                    <p>
                        <b> Use the App:</b> Install the <Link to="https://zoom.us/download" className="text-blue-700 hover:underline">Zoom app</Link>  for all functionality
                    </p>
                    <p>
                        <b>Recordings : </b>  We record the session.
                    </p>
                    <p>
                        <b>Claim Host : </b> Credentials are pinned in Slack..
                    </p>
                    <p>
                        <b>Join early? : </b>  The Zoom call opens 45 min ahead of time. Feel free to join early.
                    </p>
                    <p>
                        <b>How to Join Zoom & Claim Host</b>
                    </p>

                    <ul className="mt-4 list-disc  text-gray-700 space-y-1 ml-5">
                        <li className=""> Find the link to the class meeting either in your calendar invite for the session or pinned in the teachers slack channel.</li>
                        <li className="">Join with one click</li>
                        <li className="">Go to the participants list and “Claim host”.</li>
                        <li className="">Sign in with the host key to become the host. </li>
                        <li className="mb-5">You can find the host key (a series of 6 numbers) pinned in the teacher Slack channel.</li>
                        <li className="mt-5">Please make your co-teachers for the sessions co-hosts by right-clicking on their name from the participants list.</li>
                        <li>Please do not forget to record the class. We record only Input and Q&A Sessions.</li>

                    </ul>


                    <p>
                        <b>Recordings </b><br/>
                        <p>Recordings automatically save into a drive students have access to as viewers. This Drive is pinned to the students slack channel. Recordings are available for whole semester. Break out rooms cannot be recorded.</p>
                    </p>

                    <p>
                        <b>Default Zoom Settings</b>
                    </p>

                <ul className="mt-4 list-disc list-inside text-gray-700 space-y-1">
                    <li className="">When starting the meeting, audio is off, your video is off and recording is off.</li>
                    <li className=""> Hosts are allowed to add co-hosts.</li>
                    <li className="">Possibility to send files via meeting chat.</li>
                    <li className=""> Breakout rooms enabled. How to setup breakout rooms Click the links below to watch a video and read an important article.</li>

                   {/* <li > <Link to="https://www.youtube.com/watch?v=GDKJM6JhyUY" className="hover:underline text-blue-800">Using Breakout Rooms During a Meeting. </Link></li>  */}
                   <li className="mb-4">Using Breakout Rooms During a Meeting
  <iframe
    
    height="315"
    className="rounded-lg my-5 w-full"
    src="https://www.youtube.com/embed/GDKJM6JhyUY"
    title="Using Breakout Rooms During a Meeting"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
  ></iframe>
</li>

                   <li> <Link to="https://www.cmu.edu/canvas/teachingonline/zoom/breakoutrooms.html" className="hover:underline text-blue-800">Breakout Rooms in Zoom - Canvas - Carnegie Mellon University
. </Link></li> 
                </ul>


                </div>

            </div>




        </>
    ),
};