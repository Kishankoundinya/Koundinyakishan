import React, { useState } from "react";
import { projects } from '../../constants'
import Reveal from '../Reveal/Reveal'
import { FaGithub } from 'react-icons/fa'
import { FiExternalLink } from 'react-icons/fi'

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
    id='Project'
<<<<<<< HEAD
    className='flex-1 min-h-screen flex flex-col justify-center pt-28 pb-28 md:pb-16 px-5 sm:px-8 md:px-10 lg:px-16 font-sans relative'
    >
      <div className="w-full max-w-7xl mx-auto">
      <Reveal className="text-center mb-10">
        <h2 className="text-4xl font-bold text-primary">PROJECTS</h2>
        <div className="w-32 h-1 bg-accent mx-auto mt-3"></div>
=======
    className='py-24 pb-24 px-[6vw] md:px-[7vw] lg:px-[10vw] font-sans relative'
    >
      <Reveal className="text-center mb-16">
        <h2 className="text-4xl font-bold text-primary">PROJECTS</h2>
        <div className="w-32 h-1 bg-accent mx-auto mt-4"></div>
        <p className="text-secondary mt-4 text-lg font-semibold"></p>
>>>>>>> origin/main
      </Reveal>

      {/* Projects Grid */}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 120}>
            <div
              onClick={() => handleOpenModal(project)}
<<<<<<< HEAD
              className="group glass-card border rounded-3xl overflow-hidden shadow-2xl cursor-pointer hover:-translate-y-2 hover:border-accent hover:shadow-[0_12px_32px_rgba(29,158,196,0.28)] transition-all duration-300 h-full"
=======
              className="group bg-card border border-line rounded-3xl overflow-hidden shadow-2xl cursor-pointer hover:-translate-y-2 hover:shadow-purple-500/30 transition-all duration-300 h-full"
>>>>>>> origin/main
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center gap-3 p-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white text-black p-2.5 rounded-full hover:bg-accent hover:text-white transition-colors"
                  >
                    <FaGithub size={18} />
                  </a>
                  <a
                    href={project.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white text-black p-2.5 rounded-full hover:bg-accent hover:text-white transition-colors"
                  >
                    <FiExternalLink size={18} />
                  </a>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">
                  {project.title}
                </h3>
                <p className="text-muted mb-4 text-sm leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                <div className="mb-2">
                  {project.tags.slice(0, 4).map((tag, index) => (
                    <span
                      key={index}
                      className="inline-block bg-tag text-accent text-xs font-semibold rounded-full px-2 py-1 mr-2 mb-2"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
<<<<<<< HEAD
          <div className="glass-card rounded-xl shadow-2xl w-full sm:w-[80%] md:w-[70%] lg:w-[60%] max-w-2xl overflow-hidden relative max-h-[90vh] overflow-y-auto border">
            <div className="flex justify-end p-4 sticky top-0 bg-card/60 backdrop-blur-md">
=======
          <div className="bg-card rounded-xl shadow-2xl w-full sm:w-[80%] md:w-[70%] lg:w-[60%] max-w-2xl overflow-hidden relative max-h-[90vh] overflow-y-auto border border-line">
            <div className="flex justify-end p-4 sticky top-0 bg-card">
>>>>>>> origin/main
              <button
                onClick={handleCloseModal}
                className="text-primary text-3xl font-bold hover:text-accent cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="flex flex-col">
              <div className="w-full flex justify-center px-4">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full object-contain rounded-xl shadow-2xl max-h-[200px]"
                />
              </div>
              <div className="p-6 lg:p-8">
                <h3 className="text-2xl lg:text-3xl font-bold text-primary mb-4">
                  {selectedProject.title}
                </h3>
                <p className="text-secondary mb-6 text-sm lg:text-base">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-tag text-accent text-xs font-semibold rounded-full px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-soft hover:bg-accent hover:text-white text-secondary px-4 py-3 rounded-xl text-sm font-semibold text-center transition-colors duration-300"
                  >
                    View Code
                  </a>
                  <a
                    href={selectedProject.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-accent hover:opacity-90 text-white px-4 py-3 rounded-xl text-sm font-semibold text-center transition-colors duration-300"
                  >
                    View Live
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
<<<<<<< HEAD
      </div>
=======
>>>>>>> origin/main

    </section>
  )
}

export default Work
