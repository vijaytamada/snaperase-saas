import React from 'react'
import Header from '../components/Header'
import Steps from '../components/Steps'
import Slider from '../components/Slider'
import Pricing from '../components/Pricing'
import Testimonials from '../components/Testimonials'
import TryNow from '../components/TryNow'

const HomePage = () => {
  return (
    <div>
      {/* Hero section */}
      <Header/>

      {/* Steps section */}
      <Steps/>

      {/* Slider section */}
      <Slider/>

      {/* Plans section */}
      <Pricing/>

      {/* Testimonials section */}
      <Testimonials/>

      {/* Try Now section */}
      <TryNow/>
    </div>
  )
}

export default HomePage