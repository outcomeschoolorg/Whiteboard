
export const stepSix = {
    id: 'Course',
    type: 'step' as const,
    title: 'Step 6: Tools & Platforms — Course Sheet',
    component: () => (
        <>

            <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md  mb-8">
                <h2 className="text-xl font-semibold text-gray-800">{stepSix.title}</h2>
                <div className="text-gray-700 mt-4 leading-relaxed space-y-3" >
                    <p>
                        <b>Purpose: </b> <br />
                        Organize courses, assign availability, and track feedback. Availability codes: Lead | Assist | Not available. Bootcamps include feedback tabs. Update Sheet promptly if your status changes.
                    </p>

                    <p>
                        We use the Course Sheet to organize the course. Volunteers indicate their availability...
                    </p>

                    <p>
                        <b>Link: </b> <br />
                        The link to your Course Sheet is pinned in Slack.
                    </p>

                    <p>
                        <b>Course Management: </b> <br />
                        We use the Course Sheet to organize the course.
                    </p>

                    <p>
                        <b>Availability & Ownership: </b> <br />
                        Volunteers assign themselves to the session. They show when they are available to teach.
                    </p>

                    <p>
                        <b>Feedback: </b> <br />
                        Bootcamps & Circles have a feedback tab where we collect feedback about the session.
                    </p>

                    <p>
                        <b>Add your availability</b>
                    </p>

                    <p>
                        Before the Planning Sessions and Mid-Semester Planning, we will allocate the roles in the course sheet, please for that:
                    </p>

                    <p>
                        Change your availability status under your name accordingly:
                    </p>

                    <p>
                        <b>Available (Lead session)</b> <br />
                        You are available to lead the session. This means you can prepare the content, guide the class, and take the main teaching role. Youu’ll be the primary point of contact for learners during the session.
                    </p>

                    <p>
                        <b>Available (Assist only)</b>
                        You are available to support the session, but not to lead it. You can help answer questions, support group work, or assist the lead teacher as needed.
                    </p>

                    <p>
                        <b>Backup (Preferable)</b>
                        You are preferably available as a backup. You’re not completely sure you can join, but if someone drops out or there's an urgent need, you could potentially step in.
                    </p>

                    <p>
                        <b> Not Available</b>
                        <p>You are not available for this session and should not be assigned any role.</p>
                    </p>

                    <p>
                        <b> Not available anymore?</b>
                        <p>Mark it in the Course Sheet so that others can see it and let your team knows in your teaching team communication channel.</p>
                    </p>


                </div>

            

            </div>




        </>
    ),
};