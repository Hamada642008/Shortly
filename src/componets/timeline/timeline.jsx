import React from 'react'
import icon1 from '../../assets/icon-brand-recognition.svg'
import icon2 from '../../assets/icon-detailed-records.svg'
import icon3 from '../../assets/icon-fully-customizable.svg'
import './timeline.css'
export default function Timeline() {
    return (
        <div className='py-40 bg-gray-200 translate-y-[-55px] parentcard '>
            <div className='text-center px-5 '>
                <h1 className='text-3xl font-bold'>Advanced Statistics</h1>
                <p className='md:w-[35%] sm:w-[80%] m-auto text-gray-500'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sequi ullam minus quod expedita atque delectus</p>
            </div>

            <hr className='absolute left-1/2 top-[60%] border-4 lg:rotate-0 rotate-90 border-teal-500 w-[50%] max-sm:w-[90%]   -translate-x-1/2 m-auto'/>

            <div className='w-[80%] m-auto lg:flex gap-4 relative pt-10'>
                <div className='bg-white p-4 rounded-sm '>
                    <div className='flex justify-center bg-indigo-950 w-[50px] p-2 rounded-4xl -translate-y-10  '>
                        <img src={icon1} alt="Brand Recognition" />
                    </div>
                    <h2 className='text-2xl font-bold'>Brand Recognition</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos reprehenderit consectetur repellendus veritatis minus ducimus omnis ea blanditiis itaque possimus.</p>
                </div>

                <div className='bg-white p-4 rounded-sm translate-y-8'>
                    <div className='flex justify-center bg-indigo-950 w-[50px] p-2 rounded-4xl -translate-y-10  '>
                        <img src={icon2} alt="Detailed Records" />
                    </div>
                    <h2 className='text-2xl font-bold'>Detailed Records</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos reprehenderit consectetur repellendus veritatis minus ducimus omnis ea blanditiis itaque possimus.</p>
                </div>

                <div className='bg-white p-4 rounded-sm translate-y-16 '>
                    <div className='flex justify-center bg-indigo-950 w-[50px] p-2 rounded-4xl -translate-y-10 '>
                        <img src={icon3} alt="Fully Customizable"  />
                    </div>
                    <h2 className='text-2xl font-bold'>Fully Customizable</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos reprehenderit consectetur repellendus veritatis minus ducimus omnis ea blanditiis itaque possimus.</p>
                </div>
            </div>
        </div>
    )
}