import Footer from "../Component/Footer"
import NavBar from "../Component/NavBar"


const Home = () => {
  return (
    <>

      <NavBar />

      <div className="">
        <div className="  mb-10 ">

          <div className="container mx-auto px-5 w-100 lg:w-[80%] my-20">
            <p className="text-[40px] text-center text font-semibold">Start Instructor Onboarding (Welcome)</p>
            <p className="font-normal text-[20px] text-center mt-5">
              Welcome to Outcome School, a movement built to equip underrepresented young people
              of color with life-changing technical and entrepreneurial skills. Our instructors are more
              than teachers — they’re catalysts of transformation. By joining us, you join a mission that
              uplifts communities, inspires innovation, and opens doors of opportunity. Let this
              handbook be your guide to understanding your role, our culture, and the digital tools that
              will support you. Contact: samson@outcomeschool.org
            </p>
          </div>

          <div className="primary mx-auto">
            <div className="mx-auto px-5 w-100 lg:w-[80%] py-16">

              <p className="text-[40px] text-center text font-semibold">Vision, Mission, Goals & Founding Values</p>
              <p className="font-normal text-[20px]  mt-5">
                <b> Vision: </b> Outcome School empowers underrepresented young people of color through
                technology and entrepreneurship — building not just resumes and products, but bridges
                and ecosystems.
              </p>
              <p className="font-normal text-[20px]  mt-5">
                <b> Mission:</b> To upskill young people from less privileged backgrounds so they can drive
                innovation, create solutions, and uplift their communities. Resilience over Rigidity:
                Setbacks become data. Failure becomes feedback. Growth is adaptive, not reactive.
              </p>
              <p className="font-normal text-[20px]  mt-5">
                <b> Goals: </b> To transform learners into innovators, problem-solvers, and community builders
                whose impact ripples through tech sectors and beyond.
              </p>
              <p className="font-normal text-[20px]  mt-5">
                <b> Values: </b> Dedication | Determination | Esteem | Grit | Transparency
              </p>
            </div>
          </div>

          <div className="container mx-auto px-5 w-100 lg:w-[80%] py-10">
            <p className="text-[40px] text-center text font-semibold">Our Students</p>
            <p className="font-normal text-[20px] text-start mt-5">
              Our students come from many walks of life: people of color, minorities, immigrants, and
              first-generation students. Average age ≈ 25 years old. Employment status: 40%
              underemployed, 35% unemployed, 25% students. They join Outcome to start tech careers
              or launch ventures, each with different learning speeds, experiences, and responsibilities.
              Engagement looks different, but commitment is real.
            </p>
          </div>

          <div className="primary mx-auto">
            <div className="mx-auto px-5 w-100 lg:w-[80%] py-16">
              <p className="text-[40px] text-start text font-semibold">Instructor Expectations</p>
              <p className="font-normal text-[20px]  mt-5">
                Each course has 6–8 teachers (regular) or 12–15 (bootcamp). You are never alone.
                Teamwork and communication are essential.
              </p>
              <p className="font-normal text-[20px]  mt-5">
                <b> Commitments:</b> Active participation, time commitment (~4 hrs/week), ownership of 2
                sessions, team involvement, collaboration, inclusivity.
              </p>
              <p className="font-normal text-[20px]  mt-5">
                <b> Benefits:: </b>Pedagogical design, communication, organization, cultural intelligence,
                technical confidence, leadership growth, social impact.
              </p>
            </div>
          </div>

          <div className="container mx-auto px-5 w-100 lg:w-[80%] py-10">
            <p className="text-[40px] text-center text font-semibold">Community Guidelines & Volunteer Rights</p>
            <p className="font-normal text-[20px] text-start mt-5">
              Outcome School maintains a safe learning environment online and offline. Volunteers
              uphold respect and professionalism.
            </p>
            <p className="font-normal text-[20px] text-start mt-5">
              <b> If you cannot teach: </b> 1+ week notice → substitute via Slack; ≤2 days → notify team &
              Outcome staff.
            </p>
            <p className="font-normal text-[20px] text-start mt-5">
              <b>If withdrawing: </b> Notify Outcome, inform team, request volunteering proof, fill exit form.
            </p>
            <p className="font-normal text-[20px] text-start mt-5">
              <b>Volunteer Rights: </b> Impact, inclusion, growth, recognition, recommendations, and support
              always available.
            </p>
          </div>

          <div className="primary mx-auto">
            <div className="mx-auto px-5 w-100 lg:w-[80%] py-10">

              <div className="mx-auto ">
                <p className="text-[40px] text-center text font-bold mb-5">Tools & Platforms: </p>
                <p className="text-[20px] text-start text font-bold">Course Sheet </p>
                <p className="font-normal text-[20px]  mt-3">
                  <b> Purpose :</b> Organize courses, assign availability, and track feedback. Availability codes:
                  Lead |  Assist |  Not available. Bootcamps include feedback tabs. Update Sheet
                  promptly if your status changes.
                </p>
              </div>

              <div className="mx-auto  mt-6">
                <p className="text-[20px] text-start text font-bold"> Slack Communication</p>
                <p className="font-normal text-[20px] mt-4">
                  Slack is our main platform for teamwork. Channels: Teaching Team, Student Class,
                  Community. After every class, a Slackbot check-in prompts reflections for smooth
                  handover. Stay active, collaborative, and empathetic.
                </p>
              </div>

              <div className="mx-auto  mt-6">
                <p className="text-[20px] text-start text font-bold"> Zoom</p>
                <p className="font-normal text-[20px] mt-4">
                  Install the app, use the semester link, and join 45 minutes early. Claim host via key in
                  Slack, make co-hosts, and record Input/Q&A; sessions only. Breakout rooms: assign
                  manually or automatically. Recordings are saved to shared Drive.
                </p>
              </div>

              <div className="mx-auto  mt-6">
                <p className="text-[20px] text-start text font-bold"> Attendance Tracker</p>
                <p className="font-normal text-[20px] mt-4">
                  Who: Teaching assistant. When: 20 min into class. Students must attend ≥80% of
                  sessions to earn certificates. Status: 100% Present, 50% Excused/Late, 0% Absent.
                  Cameras must remain on unless connection issues are reported.
                </p>
              </div>
              <div className="mx-auto  mt-6">
                <p className="text-[20px] text-start text font-bold"> Google Classroom</p>
                <p className="font-normal text-[20px] mt-4">
                  Used to share materials, review projects, and manage session calendar. Upload via Classroom, Create, Publish. Review student work via Grades tab. If not invited, check spam or contact Outcome team.
                </p>
              </div>
              <div className="mx-auto  mt-6">
                <p className="text-[20px] text-start text font-bold">Class Engagement Tools</p>
                <p className="font-normal text-[20px] mt-4">
                  Mentimeter : polls & Q&A ; | Kahoot: gamified quizzes. Quick icebreakers: Two Truth & a lie, Scavenger Hunt, Emoji Reactions. Resources: Menti, Kahoot, Slido.
                </p>
              </div>
            </div>
          </div>

          <div className="container mx-auto px-5 w-100 lg:w-[80%] py-6">
            <div className="mx-auto  mt-6">
              <p className="text-[25px] text-start text font-bold"> Self-Onboarding Checklist  </p>
              <p className="font-normal text-[20px] mt-4">
                Returning instructors skip to Volunteer Agreement. Steps: Accept Slack invite, RSVP
                calendar, install Zoom, accept Classroom invite (desktop only), add availability to Course
                Sheet. Once done, you’ll receive your Volunteer Agreement.
              </p>
            </div>
          </div>


          <div className="primary mx-auto">
            <div className="mx-auto px-5 w-100 lg:w-[80%] py-10">
              <p className="text-[38px] text-start text font-semibold">AI Usage at Outcome School</p>
              <p className="font-normal text-[20px]  mt-5">
                Students may not use AI note-taking tools during live sessions. We integrate AI
                responsibly: to enhance learning, not replace it. Workshops help instructors reflect on AI
                use, plan lessons, design AI-resistant materials, and recognize overuse patterns. AI
                should enhance critical thinking — not erase it.
              </p>
            </div>
          </div>





        </div>
      </div>


      <Footer />

    </>
  )
}

export default Home
