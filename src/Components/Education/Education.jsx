import React from 'react'
import { EducationInfo } from '../../constants'

const Education = () => {
  return (
    <section 
      id='Education'
      className="py-24 pb-24 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24 font-sans bg-gradient-to-r from-[#0a0824] to-[#242036]"
    >
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 sm:w-52 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold"></p>
      </div>

      {/* Education Timeline */}
      <div className="relative">
        {/* Vertical line - centered on desktop, left-aligned on mobile */}
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 sm:w-1 bg-white transform sm:-translate-x-1/2"></div>

        {/* Education Entries */}
        {EducationInfo.map((edu, index) => (
          <div
            key={edu.id}
            className={`relative flex items-center mb-16 ${
              index % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'
            }`}
          >
            {/* Timeline Circle */}
            <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 bg-gray-400 border-4 border-[#8245ec] w-10 h-10 sm:w-14 sm:h-14 rounded-full flex justify-center items-center z-10 overflow-hidden">
              <img
                src={edu.img}
                alt={edu.school}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content Section - Different positioning for desktop vs mobile */}
            <div
              className={`w-full sm:w-[calc(50%-2rem)] ml-12 sm:ml-0 ${
                index % 2 === 0 
                  ? 'sm:pr-10 sm:mr-auto' 
                  : 'sm:pl-10 sm:ml-auto'
              }`}
            >
              <div className="p-6 rounded-2xl shadow-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transform transition-transform duration-300 hover:scale-[1.02]">
                {/* School Logo and Info */}
                <div className="flex items-start sm:items-center space-x-4">
                  {/* School Logo/Image */}
                  <div className="flex-shrink-0 w-16 h-12 sm:w-20 sm:h-16 bg-white rounded-md overflow-hidden">
                    <img
                      src={edu.img}
                      alt={edu.school}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Degree, School Name, and Date */}
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <h4 className="text-sm sm:text-base text-gray-300">
                      {edu.school}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">{edu.date}</p>
                  </div>
                </div>

                <p className="mt-4 text-gray-400 font-bold">Grade: {edu.grade}</p>
                <p className="mt-3 text-sm sm:text-base text-gray-400">{edu.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Education