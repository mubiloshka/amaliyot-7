import React from 'react'
import pgoto from '../assets/Group 122.png'
import photo from '../assets/Group 92.png'
import pp from '../assets/Group 124.png'
import ppp from '../assets/Group 106.png'

const Sectionnnn = () => {
  return (
    <div>
      <div className="flex-col">
        <h1 className='text-[#2F327D] font-bold text-center text-5xl'>Our <span className='text-amber-300'>Features</span> </h1>
        <p className='text-xl text-[#696984] font-bold text-center '>This very extraordinary feature, can make learning activities more efficient</p>
      </div>

      <div className="flex items-center justify-between p-20">
              <div className="w-[600px]">
                <h2 className="text-2xl  text-[#2F327D]">
                 Tools For Teachers And Learners
                </h2>
                <p className="mt-4 text-gray-600 text-lg">
                  Skilline’s school management software helps traditional and online schools manage scheduling,
                  attendance, payments, and virtual classrooms — all in one secure cloud-based system.
                </p>
                <a
                  href="#"
                  className="mt-4 inline-block text-blue-600 font-medium hover:underline"
                >
                  Learn more →
                </a>
              </div>
      
              <div className="lg:w-1/2">
                <img
                  src={pgoto}
                  alt="Classroom"
                />
              </div>
            </div>


            <div className="flex items-center justify-between p-20">
           <div className="lg:w-1/2">
          <img
            src={photo}
            alt="Classroom"
          />
        </div>

         <div className="w-[600px]">
          <h2 className="text-2xl  text-[#2F327D]">
            Everything you can do in a physical classroom, you can do with{" "}
            <span className="text-yellow-500">Skilline</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Skilline’s school management software helps traditional and online schools manage scheduling,
            attendance, payments, and virtual classrooms — all in one secure cloud-based system.
          </p>
          <a
            href="#"
            className="mt-4 inline-block text-blue-600 font-medium hover:underline"
          >
            Learn more →
          </a>
        </div>
      </div>

       <div className="flex items-center justify-between p-20">
              <div className="w-[600px]">
                <h2 className="text-2xl  text-[#2F327D]">
                 Tools For Teachers And Learners
                </h2>
                <p className="mt-4 text-gray-600 text-lg">
                  Skilline’s school management software helps traditional and online schools manage scheduling,
                  attendance, payments, and virtual classrooms — all in one secure cloud-based system.
                </p>
                <a
                  href="#"
                  className="mt-4 inline-block text-blue-600 font-medium hover:underline"
                >
                  Learn more →
                </a>
              </div>
      
              <div className="lg:w-1/2">
                <img
                  src={pp}
                  alt="Classroom"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-20">
           <div className="lg:w-1/2">
          <img
            src={ppp}
            alt="Classroom"
          />
        </div>

         <div className="w-[600px]">
          <h2 className="text-2xl  text-[#2F327D]">
            Everything you can do in a physical classroom, you can do with{" "}
            <span className="text-yellow-500">Skilline</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Skilline’s school management software helps traditional and online schools manage scheduling,
            attendance, payments, and virtual classrooms — all in one secure cloud-based system.
          </p>
          <a
            href="#"
            className="mt-4 inline-block text-blue-600 font-medium hover:underline"
          >
            Learn more →
          </a>
        </div>
      </div>
    </div>
  )
}

export default Sectionnnn
