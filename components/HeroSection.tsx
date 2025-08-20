import React from 'react'
import { SplashCursor } from './HeroSectionBackground'
import { Typewriter } from '@/components/Typewriter'
const HeroSection = () => {
  return (
    <div>
         {/* Back Ground */}
        <div className=''><SplashCursor/></div>
  
        {/*  */}
        <div>
           <div className="w-full h-svh  md:text-4xl lg:text-5xl sm:text-3xl text-2xl flex flex-row items-center justify-center bg-background font-normal overflow-hidden p-16 pt-48">
        <div className="whitespace-pre-wrap">
          <span className='text-white'>{"Namaste World!  it's me "}</span>
          
          <Typewriter
            text={[
              "Saroj Bata",
              "Mr.Bata",
              "MERN STACK DEVELOPER",
              "Building scalable apps with clean code"
             
            ]}
            speed={70}
            className="text-green-500 font-black"
            waitTime={1500}
            deleteSpeed={40}
            cursorChar={"_"}
          />
        </div>
      </div>
        </div>
    </div>
  )
}

export default HeroSection