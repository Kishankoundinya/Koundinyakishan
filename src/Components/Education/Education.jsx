import React from 'react'
import { EducationInfo } from '../../constants'
import Reveal from '../Reveal/Reveal'

const Education = () => {
  return (
    <section 
      id='Education'
<<<<<<< HEAD
      className="flex-1 min-h-screen flex flex-col justify-center pt-28 pb-28 md:pb-16 px-5 sm:px-8 md:px-10 lg:px-16 font-sans section-band"
    >
      <div className="w-full max-w-7xl mx-auto">
      <Reveal className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-primary">EDUCATION</h2>
        <div className="w-32 sm:w-52 h-1 bg-accent mx-auto mt-3"></div>
=======
      className="py-24 pb-24 px-[6vw] md:px-[7vw] lg:px-[10vw] font-sans bg-gradient-to-r from-panel to-panel2"
    >
      <Reveal className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-primary">EDUCATION</h2>
        <div className="w-32 sm:w-52 h-1 bg-accent mx-auto mt-4"></div>
        <p className="text-secondary mt-4 text-lg font-semibold"></p>
>>>>>>> origin/main
      </Reveal>

      {/* Education Cards Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {EducationInfo.map((edu, index) => (
          <Reveal key={edu.id} delay={index * 150}>
<<<<<<< HEAD
            <div className="group relative h-full glass-card border rounded-3xl p-6 overflow-hidden shadow-2xl hover:-translate-y-2 hover:border-accent hover:shadow-[0_12px_32px_rgba(29,158,196,0.28)] transition-all duration-300">
=======
            <div className="group relative h-full bg-card border border-line rounded-3xl p-6 overflow-hidden shadow-2xl hover:-translate-y-2 hover:shadow-purple-500/30 transition-all duration-300">
>>>>>>> origin/main
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-accent2"></div>

              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-soft border border-line p-1.5 overflow-hidden">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-primary leading-snug">
                    {edu.degree}
                  </h3>
                  <h4 className="text-sm text-secondary mt-1">
                    {edu.school}
                  </h4>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-6">
                <span className="bg-tag text-accent text-xs font-semibold px-3 py-1 rounded-full">
                  {edu.date}
                </span>
                <span className="bg-tag text-accent text-xs font-semibold px-3 py-1 rounded-full">
                  {edu.grade}
                </span>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                  edu.status === "Pursuing"
                    ? "bg-green-500/15 text-green-500 border border-green-500/40"
                    : "bg-soft text-secondary border border-line"
                }`}>
                  {edu.status}
                </span>
              </div>

              <p className="text-secondary mt-5 text-sm leading-relaxed">
                {edu.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
<<<<<<< HEAD
      </div>
=======
>>>>>>> origin/main
    </section>
  )
}

export default Education
