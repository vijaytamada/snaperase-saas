import React, { useState } from 'react'
import { categories } from '../assets/assets'
import { assets } from '../assets/assets'

const Slider = () => {

    const [sliderPosition, setSliderPosition] = useState(50)
    const [activeCategory, setActiveCategory] = useState('People')

    const handleSliderChange = (e) => {
        setSliderPosition(e.target.value)
    }

    return (
        <section className='px-6 py-20 md:py-16 md:px-20'>
            <h2 className='text-center text-3xl font-semibold mb-8 md:mb-0'>Stunning Quality!</h2>

            <div className='bg-gray-200  md:w-fit mx-auto rounded-4xl'>
                <div className='hidden md:flex items-center justify-center gap-1 md:gap-4 my-10 p-2'>
                    {categories.map((category, idx) => {
                        return (
                            <button key={idx} onClick={() => {
                                setActiveCategory(category)
                                setSliderPos(idx)
                            }} className={`px-5 py-2 rounded-3xl border border-gray-200 hover:text-gray-800 hover:cursor-pointer ${activeCategory === category ? 'bg-white shadow' : ''}`}>
                                {category}
                            </button> 
                        )
                    })}
                </div>
            </div>


            {/* image comparision slider */}
            <div className="relative w-full max-w-4xl overflow-hidden m-auto rounded-xl shadow-lg h-[450px]">

                {/* Original image (background) */}
                <img
                    src={assets.people_org}
                    alt="original image"
                    className="absolute top-0 left-0 w-full h-full object-cover"
                    style={{ clipPath: `inset(0 ${100.2 - sliderPosition}% 0 0)` }}
                />

                {/* Processed image (foreground) */}
                <img
                    src={assets.people}
                    alt="removed background image"
                    className="absolute top-0 left-0 w-full h-full object-cover"
                    style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
                />

                {/* Slider */}
                <input
                    type="range"
                    className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full z-10 slider"
                    min={0}
                    max={100}
                    onChange={handleSliderChange}
                    value={sliderPosition}
                    style={{ background: "transparent" }}
                />
            </div>

        </section>
    )
}

export default Slider