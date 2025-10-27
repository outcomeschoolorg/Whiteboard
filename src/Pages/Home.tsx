import Footer from "../Component/Footer"
import NavBar from "../Component/NavBar"


const Home = () => {
  return (
    <>

      <NavBar />

      <div className="bg-white">
        <div className="container mx-auto w-[80%] mb-10 pt-[3em] pb-[5em]">
            <p className="text-[40px] text-center text font-semibold">Start Instructor Onboarding (Welcome)</p>
            <p className="font-normal text-[20px]  mt-5">
              Welcome to Outcome School, a movement built to equip underrepresented young people
of color with life-changing technical and entrepreneurial skills. Our instructors are more
than teachers — they’re catalysts of transformation. By joining us, you join a mission that
uplifts communities, inspires innovation, and opens doors of opportunity. Let this
handbook be your guide to understanding your role, our culture, and the digital tools that
will support you. Contact: samson@outcomeschool.org
            </p>

        </div>
      </div>


      <Footer />

    </>
  )
}

export default Home
