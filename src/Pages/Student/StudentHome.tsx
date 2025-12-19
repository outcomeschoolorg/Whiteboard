import StudentNavBar from "./StudentNav"
import one from '../../assets/images/00.jpg'
import two from '../../assets/images/01.jpg'
import three from '../../assets/images/02.jpg'
import four from '../../assets/images/03.jpg'

const StudentHome = () => {
    return (
        <>
            <StudentNavBar />
            <div className="bg-gray-200">
            <div className="container mx-auto px-6 py-12 max-w-7xl">

                <div className="grid lg:grid-cols-2 gap-10 items-center mx-auto py-9">
                    <div>
                        <p className="text-4xl lg:text-6xl text font-bold">
                            You've joined a movement, not just a school.
                        </p>
                        <p className="mt-10 mb-3 font-medium text-gray-500">
                            We are a community built to equip underrepresented young people of color with life-changing technical and enterpreneurial skills.
                        </p>
                        <p className=" mb-3 font-medium text-gray-500">
                            Our instructors are more than teachers-teacher- they're catalysts of transformation.
                        </p> 
                        <p className=" mb-3 font-medium text-gray-500">
                            By joining us, jou join a mission that uplifts communities, inspires innovation, and opens doors of opportunity.
                        </p>
                    </div>
                    <div>
                        <div className="flex">
                                <img src={three} className="w-[50%]" />
                                <img src={four} className="w-[50%]" />
                        </div>
                        <div className="flex">
                                <img src={two} className="w-[50%]" />
                                <img src={one} className="w-[50%]" />
                        </div>
                    </div>
                </div>
            </div>
            </div>

        </>
    )
}

export default StudentHome
