// import StudentNavBar from "./StudentNav"
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import logo from '../../assets/logoo.svg';
import { getProgress, resumeStep, STUDENT_STEPS } from '../../onboardingProgress';
import { selectStudent } from '../../selectors';

const StudentsWelcome = () => {
  const progress = getProgress('student', useSelector(selectStudent)._id);
  const next = progress.videoDone
    ? `/student/${STUDENT_STEPS[resumeStep(progress, STUDENT_STEPS.length) - 1]}`
    : '/student/video';

  return (
    <>
     

       <div className="student">
            <div className='container mx-auto px-6 py-12 max-w-7xl'>

                    <img src={logo} alt="Logo" className=" " />
        <div className=' mt-[5em] items-center mx-auto text-white justify-center'>
            <p className=' font-bold w-[90%] text-8xl'>Welcome to <br/> Outcome School </p>
            <p className='mt-10 mr-5 font-medium text-4xl'>Your Journey Begins Now</p>
           <Link  to={next}>
            <button className='color px-8 py-3 rounded-sm uppercase font-medium text-xl mt-5'>
                {progress.videoDone ? 'Continue' : 'Start'}
            </button> 
            </Link>
        </div>
            </div>
       </div>

    </>
  )
}

export default StudentsWelcome
