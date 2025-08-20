import { LogoCarouselDemo } from '@/components/demo'
import HeroSection from '@/components/HeroSection'
import { IconCloud } from '@/components/renderCustomIcon'


import AboutUsSection from '@/components/ui/about-us-section'
import { IconCloudDemo } from '@/components/ui/IconCloudDemo'
import React from 'react'

const Home = () => {
  return (
    <div>
    <div className='w-full h-[50%] md:h-svh'>
       <HeroSection/>
    </div>

{/* About me */}
    <div className=''>
      <AboutUsSection/>
    </div>

    {/* Skills */}
    <div className='w-full h-svh flex flex-col md:flex-row items-center justify-center gap-2 sm:gap-4 md:gap-8 lg:gap-12 bg-[#f8f8f2]'>
      <div>
        <LogoCarouselDemo/>
      </div>
      <div>
        <IconCloudDemo/>
      </div>
    </div>
    </div>
  )
}

export default Home