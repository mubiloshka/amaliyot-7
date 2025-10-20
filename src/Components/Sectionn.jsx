import React from "react";
import imggg from '../assets/confident-teacher-explaining-lesson-pupils 1.png'

const Section = () => {
  return (
    <div>
      <div className="flex items-center justify-between p-20">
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

        <div className="lg:w-1/2">
          <img
            src={imggg}
            alt="Classroom"
          />
        </div>
      </div>

      
     
    </div>
  );
};

export default Section;
