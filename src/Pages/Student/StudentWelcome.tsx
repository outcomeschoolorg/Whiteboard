// import StudentNavBar from "./StudentNav"
import { Link } from 'react-router-dom';
import logo from '../../assets/logoo.svg';

const StudentWelcome = () => {
  return (
    <>
       {/* <StudentNavBar /> */}

       <div className="student">
            <div className='container mx-auto px-6 py-12 max-w-7xl'>

                    <img src={logo} alt="Logo" className=" " />
        <div className=' mt-[5em] items-center mx-auto text-white justify-center'>
            <p className=' font-bold w-[90%] text-8xl'>Welcome to <br/> Outcome School </p>
            <p className='mt-10 mr-5 font-medium text-4xl'>Your Journey Begins Now</p>
           <Link  to="/student/home">
            <button className='color px-8 py-3 rounded-sm uppercase font-medium text-xl mt-5'>
                Start
            </button> 
            </Link>
        </div>
            </div>
       </div>

    </>
  )
}

export default StudentWelcome
