import React from 'react'
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaPinterestP } from "react-icons/fa";
export default function Footer() {
    return (
        <div className='bg-gray-900 text-white text-center md:grid grid-cols-4 py-5'>
            <div>
                <h1 className='text-2xl font-bold'>Shortly</h1>
            </div>
            
            <div className='flex gap-7 justify-center text-left col-span-2'>
                <div>
                    <h4 className='mb-2'>Features</h4>
                    <div className='grid text-gray-500 '>
                        <a href="" className='hover:text-teal-500'>Link Shorting</a>
                        <a href="" className='hover:text-teal-500'>Branded Links</a>
                        <a href="" className='hover:text-teal-500'>Analytics</a>
                    </div>
                </div>

                <div>
                    <h4 className='mb-2'>Resources</h4>
                    <div className='grid text-gray-500 '>
                        <a href="" className='hover:text-teal-500'>Blog</a>
                        <a href="" className='hover:text-teal-500'>Developers</a>
                        <a href="" className='hover:text-teal-500'>Support</a>
                    </div>
                </div>

                <div>
                    <h4 className='mb-2'>Company</h4>
                    <div className='grid text-gray-500 '>
                        <a href="" className='hover:text-teal-500'>About</a>
                        <a href="" className='hover:text-teal-500'>Our Team</a>
                        <a href="" className='hover:text-teal-500'>Careers</a>
                        <a href="" className='hover:text-teal-500'>Contact</a>
                    </div>
                </div>
            </div>

            <div className='flex justify-center gap-3 col-start-4'>
                <a href="" className='text-xl hover:text-teal-500'><FaFacebookSquare /></a>
                <a href="" className='text-xl hover:text-teal-500'><FaTwitter /></a>
                <a href="" className='text-xl hover:text-teal-500'><FaPinterestP /></a>
                <a href="" className='text-xl hover:text-teal-500'><FaInstagram /></a>
            </div>
        </div>
    )
}
