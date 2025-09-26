import React from 'react'
import StudentImage from '../assets/student_image.svg'
import stepData from '../data/solutionData'
function step() {
  return (
    <div className='bg-blue-200 p-4'>
        <div className='my-5 flex justify-center items-center flex-col'>
            <h2 className='text-4xl text-center'>Create a cover in <span className='text-blue-500'>3</span> simple steps</h2>
            <img className='my-9' src={StudentImage} alt="student" />
        </div>
        <div className='flex flex-col'>

            {stepData.map((item, index)=>(
                <div className='flex justify-start place-items-start' key={index}>
                    <span className='bg-blue-500 text-2xl m-3 p-2 w-[200px] text-center text-white'>0{item.id}</span>
                    <span>{item.desc}</span>
                </div>
            ))}

        </div>
    </div>
  )
}

export default step