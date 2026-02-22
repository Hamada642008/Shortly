import React from 'react'
import image from '../../assets/illustration-working.svg'
function Header() {
    return (
        <header className='md:flex py-6 max-sm:px-12'>
            <div className='md:flex flex-col justify-center md:px-12 px-10 md:w-[55%]'>
                <h1 className='lg:text-6xl text-5xl font-bold'>More than just shorter links</h1>
                <p className='py-3 text-gray-500'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa nam dolores quaerat saepe et hic in temporibus esse adipisci molestias.</p>
                <a href="#" className='hover:bg-teal-300 bg-teal-500 text-white p-2 lg:w-[40%]  text-center rounded-3xl'>Get Started</a>
            </div>
            <div className='flex justify-center'>
                <img src={image} alt="illustration-working" className='w-[90%] lg:w-full'/>
            </div>
        </header>
    )
}

export default Header
