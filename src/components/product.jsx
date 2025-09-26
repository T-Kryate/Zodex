import React from 'react'
import ProductImage from '../assets/product-image.svg' 
function product() {
  return (
    <div className='pt-20 lg:pt-19 flex flex-col justify-center items-center md:py-50 lg:flex-row bg-[#E0EAFF] lg:justify-between lg:gap-20'>
      <div className='flex flex-col justify-center items-center lg:flex lg:items-baseline lg:w-[60%]'>
        <h3 className='bg-blue-300 text-center rounded-3xl px-6 py-3 lg:mb-5 lg:ml-20'>Product</h3>
        <h2 className='text-2xl md:text-4xl text-center py-4 px-6 lg:text-left lg:text-4xl lg:pl-2'>Instant Assignment Cover Page Generator <span className='font-bold'>– Made for Students, Built for Speed</span> </h2>
        <button className='m-6 p-3 md:mb-20  md:text-2xl md:p-5 rounded-2xl text-white cursor-pointer bg-blue-600'>
          <a href="/GetStarted">Get Started Now</a>
        </button>
      </div>
      <div>
        <img className='w-[1200px] lg:w-[570px]' src={ProductImage} alt="man-looking-at-his-phone-smiling" />
      </div>

    </div>
  )
}

export default product