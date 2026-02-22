import { useState } from "react"
import { FaBars  } from "react-icons/fa";
export default function Nav() {
    let [open,setopen] = useState(false)
    return (
        <nav className="overflow-hidden">
            <div className="flex justify-between px-7 py-5 ">
                <div>
                    <span className="text-2xl font-bold">Shortly</span>
                </div>
                <div className="md:flex hidden justify-between w-full text-gray-600 items-center py-2">
                    <ul className="flex gap-4 px-5">
                        <li><a href="#" className="hover:text-black">Features</a></li>
                        <li><a href="#" className="hover:text-black">Pricing</a></li>
                        <li><a href="#" className="hover:text-black">Resources</a></li>
                    </ul>
                    <ul className="flex gap-4">
                        <li><a href="#" className="hover:text-black">Login</a></li>
                        <li><a href="#" className="bg-teal-500 p-2 px-4 rounded-2xl text-white hover:bg-teal-300">Sign Up</a></li>
                    </ul>
                </div>
                <button className="md:hidden text-xl text-gray-600" onClick={()=>{setopen(!open)}}>
                    {open? "X":<FaBars />}
                </button>
            </div>
            <div className={`text-center md:hidden bg-indigo-950 text-white p-3 mx-7 rounded-md transition-all duration-400 ease-in-out overflow-hidden
            ${ open ? "max-h-[500px] opacity-100":"max-h-0 opacity-0"}`
                
            }>
                <ul className=" space-y-2">
                    <li><a href="#" className="hover:text-black">Features</a></li>
                    <li><a href="#" className="hover:text-black">Pricing</a></li>
                    <li><a href="#" className="hover:text-black">Resources</a></li>
                </ul>
                <hr className="text-gray-700 py-1"/>
                <ul className="space-y-4 ">
                    <li><a href="#" className="hover:text-black">Login</a></li>
                    <li className="bg-teal-500 p-2 px-4 rounded-2xl text-white hover:bg-teal-300"><a href="#" className="">Sign Up</a></li>
                </ul>
            </div>
        </nav>
    )
}
