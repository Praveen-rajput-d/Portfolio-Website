import React from 'react'
import { projectinformation } from '../../constant';

const Work = () => {
  return (
  <section id='work'
  className='py-24 pb-24 px-[12vw] md:px-[12px] lg:px-[16vw] font-sans relative '>
    <div className='text-center mb-16'>
  
      <h2 className=' text-4xl text-white font-bold  '>PROJECTS</h2>
      <div className='w-32 h-1 bg-purple-500 mx-auto mt-4'></div>
      <p className='text-gray-400 mt-4 text-lg font-semibold'>Showcasing my skills through innovative projects and practical solutions. </p>
    </div>
    {/*Projects grid in which the project visible*/}
    <div className='flex flex-wrap justify-center gap-12 max-w-6xl mx-auto'>
      {projectinformation.map((project)=>(
        <div key={project.id}
        className='w-full max-w-sm border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300'>
          <div className='p-4'>
          <img src={project.images} alt={project.title}
          className='w-full h-36 object-cover rounded-xl'/>
          </div>
          <div className='px-5 py-3'>
            <h3 className='text-xl font-bold text-white mb-2'>{project.title}</h3>
            <p className='text-gray-400 mb-3 pt-2 leading-snug'>{project.desc}</p>
            <div className='mb-4'>{project.technologies.map((tech,index)=>(
              <span key={index}
              className='inline-block bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1 mr-2 mb-2'>{tech}</span>
            ))}</div> 


  <div className='flex gap-4'>
            <a href={project.githubLink}
            target='_blank' 
            rel='noopener noreferrer'
            className='w-1/2 bg-gray-800 hover:bg-purple-800 text-gray-400 lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center'>View Code</a>
            <a href={project.liveApplication}
            target='_blank'
            rel='noopener noreferrer'
            className='w-1/2 bg-purple-600 hover:bg-purple-800 text-white  lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center'>View Live</a>
          </div>
          </div>
        
          </div>
      ))}

    </div>
    


  </section>
  )
}

export default Work