import React, { useState } from 'react'
import StarIcon from '../assets/star.svg'
import BlueStar from '../assets/star_blue.svg'
import solutionData from '../data/solutionData'

function Solution() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeStar, setActiveStar] = useState(false)

  const toggleActiveStar = (index)=> {
    setActiveIndex(!activeStar)
  }

  // Toggle active card (click again to unselect)
  const handleCardClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div>
      <div className='flex justify-center items-center'>
        <h2 className='bg-[#E7EFFF] px-5 py-2 m-10 rounded-4xl'>Solution</h2>
      </div>  

      {/* Card section container */}
      <div className='m-5 p-4 rounded-3xl shadow-lg shadow-blue-300'>
        
        {/* Dots for navigation */}
        <div className='flex gap-4 justify-center items-center cursor-pointer mb-6'>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`
                w-5 h-5 rounded-full cursor-pointer
                ${activeIndex === i ? "bg-blue-500" : "bg-gray-400"}
              `}
            ></span>
          ))}
        </div>

        {/* The card section */}
        <div>
          {solutionData.map((item, index) => (
            <div
              key={index}
              onClick={() => handleCardClick(index)}
              className={`
                p-4 my-4 rounded-3xl border-2 cursor-pointer transition
                ${activeIndex === index 
                  ? "bg-blue-600 border-blue-600 text-white" 
                  : "bg-white border-blue-500"}
              `}
            >
              <div className='flex justify-center items-center gap-3 px-5 py-5'>
                 {activeStar ? <img src={StarIcon} alt="star-icon"/>: <img src={BlueStar} alt="star-icon"/>}
                <h2>{item.heading}</h2>
              </div>
              <div>
                <p className='text-center'>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Solution;
