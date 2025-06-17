import React from 'react'
import Navbar from '../components/Navbar'
import LandingPage from '../components/LandingPage'
import Marquee from '../components/Marquee'
import About from '../components/About'
import Featured from '../components/Featured'

const Home = () => {
  return (
    <div className='bg-zinc-900'>
      
      <Navbar/>
      <LandingPage/>
      <Marquee/>
      <About/>
      <Featured/>
    </div>
  )
}

export default Home
