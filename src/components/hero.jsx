import React from 'react'
import HeroImage from '../assets/hero-image.svg'
import HeroShape from '../assets/hero_shape.svg'
import CountUp from 'react-countup'
import HeroShapeDesktop from '../assets/hero-shape-desktop.svg'


function hero() {
  return (
    <div className='w-100% bg-gradient-to-b from-(--blue) to-blue-950 w-full h-[1100px] md:h-[1600px] lg:h-[800px] xl:h-[870px] relative' >
   <div>

     {/* hero text section  */}
   <div className='lg:flex lg:px-7 lg:py-10 '>   
    <div className='lg:w-[70%]'>
   <h1 className='font-(neue-bold) text-4xl md:text-7xl font-bold text-center px-4 pt-20 md:leading-20 md:px-10 text-white leading-11 lg:text-left'>Create Professional Cover Pages in Seconds.</h1>
      <p className='text-center py-4 text-l md:text-3xl md:leading-10 text-white p-3 lg:text-left lg:pl-10'>Design stunning assignment covers for your academic needs using just your smartphone. No design skills required.</p>

      {/* button section  */}
      <div className='text-center flex flex-col md:flex-row md:gap-4 justify-center items-center lg:justify-start lg:pl-10'>
      <button className='text-xl hover:bg-blue-950 hover:text-white font-medium p-3 md:p-4 rounded-lg bg-white mx-10 md:mx-0 my-4 cursor-pointer'>
        <a href="/getStarted">Get Started Now</a>
      </button>
      <button className='text-xl font-medium p-2 md:p-4  border-2 border-white mx-18 md:mx-0 rounded-lg text-white cursor-pointer hover:text-blue-700 hover:bg-white'>
        <a href="/">Know More</a>
      </button>
      </div>
      </div>

      {/* Hero image section */}
      <div className='flex justify-center my-10 items-center relative'>
        <img className='md:w-[400px]' src={HeroImage} alt="man-looking-at-phone" />
            <div className='flex flex-col absolute bottom-60 gap-2 md:bottom-86'>
        <span className='text-white bg-(--blue) w-25 rounded-xl p-1 text-center text-sm'>Simple</span>
        <span className='bg-blue-200 w-25 rounded-xl p-1 text-center text-sm'>Smart</span>
        <span className='text-(--dark-blue) bg-(--light-blue) w-25 rounded-xl p-1 text-center text-sm'>Stress Free</span>
      </div>
      </div>
   </div>
      <div>
   </div>

   {/* Hero shape curve section  */}
      <div className=' relative w-full'>
        {/* phone and table view */}
        <img className='absolute top-[-50px] lg:hidden z-0 w-full' src={HeroShape} alt="hero_shape" />
      </div>

      {/* Desktop view  */}
      <div>
        <img className='hidden lg:block w-full absolute top-[700px]' src={HeroShapeDesktop} alt="shape for desktop view"/>
      </div>
      {/* countdown section  */}
      <div className='absolute flex justify-center left-[50%] right-[50%] gap-8 md:pt-20 lg:bottom-[-10px] lg:left-[800px] xl:left-[1100px] xl:bottom-[40px] '>
         <div className='text-white flex flex-col text-center'>
          <h1 className='font-bold text-3xl md:text-7xl lg:text-4xl'>
            <CountUp end={50} duration={2}/>+</h1>
          <p className='leading-4'>Students adopted Zodex</p>
        </div>
        <div className='text-white flex flex-col text-center'>
          <h1 className='text-3xl font-bold md:text-7xl lg:text-4xl'>
            <CountUp end={20} duration={2}/>
            +</h1>
          <p className='leading-4'>Universities Available</p>
        </div>
      </div>
      </div>
   
    </div>
  )
}

export default hero