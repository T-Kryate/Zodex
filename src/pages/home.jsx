import React from 'react'
import Product from '../components/product'
import Solution from '../components/solution'
import Contact from '../components/contact'
import Hero from '../components/hero'
import Step from '../components/step'
import About from '../components/about'
function home() {
  return (
    <div>
      <Hero/>
      <Product/>
      <Solution/>
      <Step/>
      {/*<Contact/>
      <About/>  */}

    </div>
  )
} 

export default home