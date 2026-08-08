import React from 'react'
import { useNavigate } from 'react-router-dom'

const HomeHeroText = () => {
    const navigate = useNavigate()

    return (
        <div className='w-full px-4 pt-28 lg:pt-40 pb-12 flex flex-col items-center text-center font-sans selection:bg-[#D3FD50] selection:text-black'>
            
            {/* Tagline / Context Builder (Clarity) */}
            <div className='inline-flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full mb-6'>
                <span className='w-2 h-2 rounded-full bg-[#D3FD50] animate-pulse'></span>
                <span className='text-xs text-neutral-400 font-medium tracking-wide uppercase'>
                    For Indian College Students
                </span>
            </div>

            {/* Main Headline (Motivation) */}
            <h1 className='text-[11vw] sm:text-[9vw] lg:text-[5.5vw] font-black uppercase tracking-tight leading-[10vw] lg:leading-[5vw] text-white max-w-4xl'>
                Build <span className='text-[#D3FD50] italic'>Consistency</span>.<br />
                Get Discovered.
            </h1>

            {/* Subheadline (Clarity & Trust) */}
            <p className='mt-6 text-base lg:text-lg text-neutral-400 max-w-md lg:max-w-xl font-normal leading-relaxed px-2'>
                Join the <span className='text-white font-semibold'>60-Day Coding Challenge</span>. 
                Ship code daily, maintain your public streak, and build the proof of work that recruiters actually look for.
            </p>

            {/* Single Action Button with Navigation hook */}
            <div className='mt-8 w-full sm:w-auto px-4 sm:px-0'>
                <button 
                    type="button"
                    onClick={() => navigate('/dashboard')}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                            navigate('/dashboard');
                        }
                    }}
                    className='w-full sm:px-10 bg-[#D3FD50] text-black font-bold uppercase tracking-wider py-4 text-sm rounded-none hover:bg-white transition-all transform active:scale-95 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]'
                >
                    Start 60 Days Challenge
                </button>
            </div>

            {/* Quick Micro-Benefit Badges for Late-Night Mobile Users */}
            <div className='mt-12 grid grid-cols-3 gap-2 w-full max-w-md border-t border-neutral-950 pt-6 text-left px-2'>
                <div>
                    <p className='text-xs text-neutral-500 uppercase tracking-wider font-mono'>Track</p>
                    <p className='text-sm text-neutral-200 font-medium mt-0.5'>1 Commit/Day</p>
                </div>
                <div className='border-x border-neutral-900 px-3'>
                    <p className='text-xs text-neutral-500 uppercase tracking-wider font-mono'>Share</p>
                    <p className='text-sm text-neutral-200 font-medium mt-0.5'>1 Post/Day</p>
                </div>
                <div className='pl-2'>
                    <p className='text-xs text-neutral-500 uppercase tracking-wider font-mono'>Duration</p>
                    <p className='text-sm text-neutral-200 font-medium mt-0.5'>60 Days</p>
                </div>
            </div>

        </div>
    )
}

export default HomeHeroText
