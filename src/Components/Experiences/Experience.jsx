import React, { useState } from 'react'
import { FaTimes,FaChevronLeft,FaChevronRight,FaImage } from 'react-icons/fa';
import {  Experiences } from '../../constant';
const Experience = () => {
  const[selectedExperience,setSelectedExperience]=useState(null);
  const[currentImage,setCurrentImage]=useState(0);
  //function for opening the galllery
  const openGallery=(experience)=>{
    setSelectedExperience(experience);
    setCurrentImage(0);
  };
  //close gallery
  const closegallery=()=>{
    setSelectedExperience(null);
    setCurrentImage(0);
  }
  //function for the next image
  const nextImage=()=>{
    setCurrentImage((prev)=>(prev+1)%selectedExperience.images.length);
  };

  //previous image
  const prevImage=()=>{
    setCurrentImage((prev)=>prev===0 ?selectedExperience.images.length-1:prev-1);
  };
  return (
    <section 
    id="experience"
    className='relative py-20 px-[7vw] lg:px-[12vw] bg-[#050414] text-white overflow-hidden'>
      {/*Background Glow*/}
      <div className='absolute top-0 left-0 w-72 h-72 bg-purple-600/10 blur-[120vw] rounded-full'></div>

      {/*Section Heading*/}
      <div className='relative text-center mb-16'>
        <div className='flex items-center justify-center gap-3 mb-4'>
          <div className='w-16 h-[2px] bg-purple-500'></div>
          <span className='border border-purple-500 rounded-full px-5 py-1 text-sm'>
            MY JOURNEY
          </span>
          <div className='w-16 h-[2px] bg-purple-500'></div>

        </div>
        <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold'>Experience &{" "}
          <span className='text-purple-500'>LEARNING JOURNEY</span>
        </h2>
        <p className='text-gray-400 mt-4 text-base sm:text-lg'>A showcase of my projects, Skills and growth as a developer</p>
      </div>
      {/*Experience Timeline*/}
      <div className='relative max-w-5xl mx-auto'>

        {/*Timeline line*/}
        <div className='absolute left-[10px] sm:left-[15px] top-0 bottom-0 w-[2px] bg-purple-500 shadow-[0_0_12px_#8245ec]'></div>
        <div className='space-y-12'>
          {Experiences.map((experience,index)=>(
            <div key={index}
            className='relative pl-10 sm:pl-14'>
              {/*Timeline Dot*/}
              <div className='absolute left-0 sm:left-[5px] top-5 w-5 h-5 rounded-full bg-purple-500 border-4 border-[#050414] shadow-[0_0_15px_#a855f7]'></div>
              {/*Date*/}
              <span className='inline-block mb-3 bg-purple-900/50 border border-purple-500/30px px-4 py-1 rounded-full text-sm font-semibold text-purple-200'>{experience.date}</span>
              {/*Experience Card*/}
              <div className='group bg-[#111024[/90 border border-purple-500/20 rounded-2xl sm:p-7 hover:border-purple-500/70 hover:shadow-[0_0_25px_rgba(130,69,236,0.2)] transition-all duration-300'>
              <div className='flex flex-col sm:flex-row gap-5'>
                {/*Logo*/}
                <div className='w-28 sm:w-36 sm:h-36 shrink-0 bg-white/5 border border-purple-500/30 rounded-xl p-3 flex items-center justify-center'>
                <img 
                src={experience.logo}
                alt={experience.title}
                className='w-full h-full object-contain'
                /></div>
                {/*details*/}
                <div className='flex-1'>
                  <h3 className='text-xl sm:text-2xl font-bold text-white'>{experience.title}</h3>
                  <h4 className='text-purple-400 font-semibold mt-1'>{experience.role}</h4>
                  <p className='text-gray-300 text-sm sm:text-base leading-relaxed mt-3'>{experience.description}</p>

                  {/*Technologies*/}
                  <div className='flex flex-wrap gap-2 mt-4'>
                    {experience.technologies.map((tech,i)=>(
                      <span key={i}
                    className='px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/20 text-purple-300 text-xs sm:text-sm'>{tech}</span>
                  ))}
                  </div>


                  {/*view images button*/}
                  <button 
                  onClick={()=>openGallery(experience)}
                  className='mt-5 flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500 text-purple-400 font-semibold hover:bg-purple-600 hover:text-white hover:shadow-[0_0_15px_#8245ec] transition-all duration-300'>
                    <FaImage/>
                    View Images 
                    <FaChevronRight className='text-xs'/>
                  </button>
                </div>
              </div>
              </div>
              </div>
          ))}
        </div>
      </div>

      {/*Image gallery view*/}
         {selectedExperience&&(
          <div className='fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4'
          onClick={closegallery}>
            <div className='relative w-full max-w-4xl bg-[#0c0b1d] border border-purple-500/60 rounded-2xl p-5 sm:p-8 shadow-[0_0_40px_rgba(130,69,236,0.25)]'
            onClick={(e)=>e.stopPropagation()}>

              {/*close button*/}
              <button 
              onClick={closegallery}
              className='absolute top-4 right-4 text-gray-300 hover:text-purple-400 text-2xl transition'>
                <FaTimes/>
              </button>

              {/*modal heading*/}

              <h3 className='text-xl sm:text-3xl font-bold text-white pr-8'>
                {selectedExperience.title}
              </h3>

              <p className='text-gray-400 mt-2 mb-6'>
                Project screenshots and developement journey
              </p>
              {/*main image*/}
              <div className='relative w-full h-[250px] sm:h-[430px] bg-black/40 rounded-xl overflow-hidden border border-purple-500/30'>
              <img 
              src={selectedExperience.images[currentImage]}
              alt={`${selectedExperience.title} ${currentImage +1}`}
              className='w-full h-full object-contain'/>

              {/* previous Button*/}
              {
                selectedExperience.images.length>1 &&(
                  <button 
                  onClick={prevImage}
                  className='absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-purple-600/80 hover:bg-purple-500 flex items-center justify-center transition'>
                    <FaChevronLeft/>
                  </button>
                )
              }

              {/*Next button*/}
              {selectedExperience.images.length>1 &&(
                <button
                onClick={nextImage}
                className='absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-purple-600/80 hover:bg-purple-500 flex items-center justify-center transition'>
                  <FaChevronRight/>
                </button>
              )}
              </div>

              {/*Image Indicators*/}
              <div className='flex justify-center items-center gap-3 mt-6'>
                {selectedExperience.images.map((_,index)=>(
                  <button key={index}
                  onClick={()=>setCurrentImage(index)}
                  aria-label={`View image ${index+1}`}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentImage===index
                    ?"bg-purple-500 scale-125":"bg-gray-600 hover:bg-purple-400"}
                    `}
                    />
                ))}
              </div>

              {/*Image Counter*/}
              <p className='text-center text-gray-400 text-sm mt-4'>
                Image {currentImage+1} of{" "}
                {selectedExperience.images.length}
              </p>
            </div>
          </div>
         )}
    </section>
  );
}

export default Experience