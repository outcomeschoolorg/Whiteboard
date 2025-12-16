

export const stepTen = {
    id: 'Google',
    type: 'step' as const,
    title: 'Step 10: Tools & Platforms — Google Classroom',
    component: () => (
        <>

            <div className="border-l-4 border-[#5126BF] bg-blue-50 p-6 rounded-md  mb-8">
                <h2 className="text-xl font-semibold text-gray-800">{stepTen.title}</h2>
                <div className="text-gray-700 mt-4 leading-relaxed space-y-3" >
                    <p>
                        <b> Link: </b> The link to your classroom is pinned in Slack.
                    </p>
                    <p>
                        <b>Purpose: </b>  <br />
                        We use Google Classroom as our learning platform. We use it for two functions: Sharing material with the students and reviewing projects. You can also use it to create material.

                    </p>

                    <p>
                        <b>Google Drive: </b> <br />
                        Your Google Classroom is connected to a Google Drive where material is stored.
                    </p>

                    <p>
                        <b>Calendar: </b> <br />
                        Students are invited to the sessions through the calendar from the classroom
                    </p>
                    <p>Watch the video below.</p>
                    <p>Set up classes, host virtually, create content, give feedback and more</p>

                    <iframe
                        height="315"
                        className="rounded-lg my-5 w-full"
                        src="https://www.youtube.com/embed/UEFgW--0094?list=PLP7Bvyb3ap44G3Gt_mTxOHoCcIYTBIixg"
                        title="Set up classes, host virtually, create content, give feedback and more"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>




                    <p><b>How to Upload Materials on Google Classroom </b></p>
                    <ul className="mt-4 list-disc list-inside text-gray-700 space-y-1">
                        <li >Go to Classwork. </li>
                        <li >Go to Create.</li>
                        <li > Select material to upload material, which is shared with the students.</li>
                        <li>Select Topic to create a new section that can hold multiple materials.</li>
                        <li>Draft function: drafts are only visible to teachers - not to the students (yet). You can already work on material before sharing it with students. In order to share it, you publish the material.</li>
                    </ul>
                    <p><b>Review Projects</b></p>
                    <p>
                        Go to the Grades section. You find all the students; you can see who turned in the homework. Once you click on it, you can review their work, write a comment, and return it.
                    </p>

                    <p><b>Are you not in Google Classroom?</b></p>
                    <p>
                        You should have received an email invitation from Outcome. Please check your emails and spam folder. Otherwise, please get in touch with the Outcome team via Slack.
                    </p>


                </div>

            </div>




        </>
    ),
};