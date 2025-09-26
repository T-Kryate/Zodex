import React from 'react'
import logo from '../assets/logo.svg'
import { Link } from 'react-router-dom'
import Hamburger from '../assets/hamburger.svg'
import Close from '../assets/close.svg'
import { useState } from 'react'



function nav() {

  const [showNav, setShowNav] = useState(true)
  const handleToggle =()=> {
    setShowNav(!showNav)
  }

  const removeNav =()=> {
    setShowNav(true)
  }


  return (
    <div className='p-10'> 
        <div className='hidden md:flex flex-row w-full justify-between'>
          <div>
            <Link to='/'><img className='cursor-pointer pl-8' src={logo} alt="Zodex-logo" /></Link>
          </div>
        <div>
          <ul className='flex items-center'>
            <li className='mx-2 cursor-pointer hover:text-blue-700'>Product</li>
            <li className='mx-2 cursor-pointer hover:text-blue-700'>Solution</li>
            <li className='mx-2 cursor-pointer hover:text-blue-700'>Contact</li>
            <li className='mx-2 cursor-pointer hover:text-blue-700'>About Us</li>
            <li className='mx-2 text-white cursor-pointer hover:bg-blue-950 bg-blue-700 p-3 rounded-full'>
              <Link to='/GetStarted'>Get Started</Link>
            </li>
          </ul>
        </div>
        </div>
        <div className="mobile flex justify-between md:hidden">
          <div>
            <Link to='/'><img onClick={removeNav} src={logo} alt="Zodex-logo"/></Link>
          </div>
          <div>
            {showNav?<img className='cursor-pointer' onClick={handleToggle} src={Hamburger}alt="hamburger" />:<img  className='w-7 cursor-pointer'  onClick={handleToggle} src={Close} alt="close" />}
            
          </div>
        
        {!showNav && <ul className=' absolute top-25 left-0 pl-10 text-lg bg-white w-full h-full z-10'>
           <li onClick={removeNav} className='my-3 cursor-pointer hover:text-blue-700'>Product</li>
            <li onClick={removeNav} className='my-3 cursor-pointer hover:text-blue-700'>Solution</li>
            <li onClick={removeNav} className='my-3 cursor-pointer hover:text-blue-700'>Contact</li>
            <li onClick={removeNav} className='my-3 cursor-pointer hover:text-blue-700'>About Us</li>
            <li onClick={removeNav} className='my-3 text-white cursor-pointer hover:bg-blue-950 bg-blue-700 p-3 rounded-full w-40'>
              <Link to='/GetStarted'>Get Started</Link>
            </li>
          </ul>
       }
        </div>
    </div>
  )
}

export default nav