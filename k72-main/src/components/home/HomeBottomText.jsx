import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='w-full max-w-5xl mx-auto px-4 mt-12 mb-24 flex flex-col lg:flex-row items-center justify-between gap-8 font-sans'>
      
      {/* Informative Side-Text describing the Day 12 edge cases & standing */}
      <div className='w-full lg:w-[28vw] text-center lg:text-left order-2 lg:order-1'>
        <p className='text-xs font-mono uppercase text-neutral-500 tracking-widest mb-2'>
          How It Works
        </p>
        <p className='text-sm text-neutral-400 leading-relaxed'>
          Every night, unlock a targeted assignment. Commit to GitHub, document your architecture on LinkedIn, and build an unshakeable proof-of-work streak that speaks louder than any resume.
        </p>
      </div>

      {/* Required Route Navigation: Dashboard & Day/12 */}
      <div className='w-full lg:w-auto flex flex-col sm:flex-row items-center justify-center gap-4 order-1 lg:order-2'>
        
        {/* Route 2: Dashboard Link */}
        <Link 
          to='/dashboard' 
          className='w-full sm:w-auto text-center border-2 border-white hover:border-[#D3FD50] hover:text-[#D3FD50] text-white font-bold uppercase tracking-wider text-sm py-4 px-8 transition-all duration-300'
        >
          View Dashboard
        </Link>

        {/* Route 3: Challenge Day 12 Link */}
        <Link 
          to='/day/12' 
          className='w-full sm:w-auto text-center border-2 border-white hover:border-[#D3FD50] hover:text-[#D3FD50] text-white font-bold uppercase tracking-wider text-sm py-4 px-8 transition-all duration-300'
        >
          Explore Day 12
        </Link>

      </div>
    </div>
  )
}

export default HomeBottomText
