import React from 'react'
import logo from '../assets/Group 126.png'
import devochka from '../assets/header-pic.png'

const Header = () => {
    return (
        <div className='bg-[#FFF2E1] '>
            <nav className="flex justify-between items-center px-10 py-6 ">
                <img src={logo} alt="" />
                <ul className="flex gap-8 text-[#252641]">
                    <li className="">Home</li>
                    <li className="">Careers</li>
                    <li className="">Blog</li>
                    <li className="">About Us</li>
                </ul>
                <div className="flex space-x-3">
                    <button className="bg-white text-gray-800 border border-gray-300 rounded-[80px] px-5 py-2 w-[100px]">
                        Login
                    </button>
                    <button className="bg-[#F48C06] text-white rounded-[80px] px-5 py-2">
                        Sign Up
                    </button>
                </div>
            </nav>

            <section className="flex items-center justify-around p-10">
                <div className="">
                    <h1 className="text-4xl font-bold text-[#2F327D] ">
                        <span className="text-[#F48C06]">Studying Online</span> is now <br /> much easier
                    </h1>
                    <p className="mt-5 text-gray-600 text-lg">
                        Skilline is an interesting platform that will teach you in a more interactive way.
                    </p>
                    <div className="flex items-center gap-4 mt-8">
                         <button className="bg-[#F48C06] text-white rounded-[80px] px-5 py-2 w-[100px]">
                        Sign Up
                    </button>
                        <span className="text-gray-700 font-medium">Watch how it works</span>
                    </div>
                </div>

                <div className="mt-10 ">
                    <img
                        src={devochka}
                        alt="Student"
                        className="w-[400px]"
                    />
                </div>
            </section>
        </div>
    )
}

export default Header
