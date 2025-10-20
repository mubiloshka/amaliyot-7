import React from 'react'
import img1 from '../assets/Group 22.png'

const Section = () => {
    return (
        <div>
            <section className="text-center py-12 ">
                <h2 className="text-4xl font-bold text-[#2F327D]">
                    What is <span className="text-orange-500">Skilline?</span>
                </h2>
                <p className="mt-4 text-gray-600 ">
                    Skilline is a platform that allows educators to create online classes whereby they can store course <br />
                    materials, manage assignments, quizzes, exams, monitor due dates, and provide feedback — all in one place.
                </p>

                <div className="p-6 text-center flex gap-50 justify-center items-center">
                    <div
                        className="bg-black text-white p-4 mb-6 w-[500px] h-[300px] bg-center bg-cover"
                        style={{ backgroundImage: `url(${img1})` }}
                    >
                        <h3 className="pt-[100px] text-3xl">FOR INSTRUCTORS</h3>
                        <button className="border-amber-950 text-black px-4 py-1 mt-2">Start a class today</button>
                    </div>

                    <div
                        className="bg-black text-white p-4 mb-6 w-[500px] h-[300px] bg-center bg-cover"
                        style={{ backgroundImage: `url(${img1})` }}
                    >
                        <h3 className="pt-[100px] text-3xl">FOR STUDENTS</h3>
                       <button className="border-amber-950 text-black px-4 py-1 mt-2">Start a class today</button>
                    </div>
                </div>
     </section>
        </div>
    )
}

export default Section
