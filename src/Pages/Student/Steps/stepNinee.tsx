import { Link } from "react-router-dom";

export const stepNinee = {
    id: 'and',
    type: 'step' as const,
    title: 'Step 9: Attendance Tracker',
    component: () => (
        <>

            <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md  mb-8">
                <h2 className="text-xl font-semibold text-gray-800">{stepNinee.title}</h2>
                <div className="text-gray-700 mt-4 leading-relaxed space-y-3" >

                    <p>
                        <b>Link : </b> <br />
                        <Link to="https://csuf.screenstepslive.com/m/59146/l/1219888-taking-attendance-in-a-zoom-meeting" className="text-blue-700 hover:underline">   Taking Attendance in a Zoom Meeting | Zoom | IT Knowledge Base </Link>
                    </p>

                    <p>
                        <b>Who: </b> <br />
                        The teaching assistant tracks attendance
                    </p>
                    <p>
                        <b>When: </b> <br />
                        Every regular class (usually 20 minutes into the session)
                    </p>
                    <p>
                        <b>Access: </b> <br />
                        Credentials are pinned in your teaching teams' Slack channel
                    </p>

                    <p>
                        <b>Why track attendance?</b>
                    </p>
                    <p>We ask learners to join at least 80% of the sessions to obtain a certificate. We believe students can only learn if they attend. That's why attendance tracking is essential. ReDI follows up regularly with students with low attendance to offer support.</p>

                    <p>Attendance Status per Session</p>
                    <p>
                        <b>100% – Present: </b>
                        Arrive on time, actively participate, and keep the camera on.
                    </p>
                    <p>
                        <b>50% – Excused: </b>
                        Notify in advance if unable to attend
                    </p>
                    <p>
                        <b>50% – Late: </b>
                        Arrival more than 15 minutes late. Please mark as "Excused". If no excuse is known, select "Other." No explanation from students is required.
                    </p>
                    <p>
                        <b>50% – Early Leave: </b>
                        Leaving before the break. Please mark as "Excused". If no excuse is known, select "Other." No explanation from students is required.
                    </p>
                    <p>
                        <b>0% – Absent: </b>
                        No prior communication of absence Camera on Policy
                    </p>
                    <p>Students will only be marked as "present", if they join the class with their <b>camera on</b>.
                    </p>
                    <p>
                        If a student should experience internet connection problems during the class, they should either write it in the chat or unmute themselves to inform teachers and fellow students. If this is not possible, students should inform the class through a message in their students slack channel.
                    </p>
                    <p><b>How to track Attendance?</b></p>
                    <p>Click below and watch video</p>
                 <p>
  Reporting Zoom Meeting Attendance
</p>

<iframe
  height="315"
  className="rounded-lg my-5 w-full"
  src="https://www.youtube.com/embed/g6RWIDaqBRM"
  title="Reporting Zoom Meeting Attendance"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
></iframe>



                </div>

            </div>




        </>
    ),
};