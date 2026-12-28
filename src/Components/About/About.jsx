import React, { useEffect, useState } from "react";

import Tilt from "react-parallax-tilt";
import portfolioImage1 from "../../assets/portfolioImage1.jpeg";
import resume from "../../assets/Resume4thyear.pdf";
const About = () => {
  const words=[
    "Java Developer",
    "React.js Developer",
    "Software Developer",
  
    "Backend Developer",
  ];

  //typing effect is generate by using usestate hooks
  const[text,setText]=useState("");
  const[wordIndex,setWordIndex]=useState(0);
  const[isDeleting,setIsDeleting]=useState(false);
  useEffect(()=>{
    const currentword=words[wordIndex];
    let delay=isDeleting?60:100;
    if(!isDeleting&& text==currentword){
      delay=1500;
    }
    if(isDeleting&&text==""){
      delay=300;
    }
    const timer=setTimeout(() => {
      if(!isDeleting){
        if(text.length<currentword.length){
          setText(currentword.substring(0,text.length+1));
        }else{
          setIsDeleting(true);
        }
      }else{
        if(text.length>0){
          setText(text.substring(0,text.length-1));
        }else{
          setIsDeleting(false);
          setWordIndex((prev)=>(prev+1)%words.length);
        }
      }
      
    }, delay);

    return ()=>clearTimeout(timer);

  },[text,isDeleting,wordIndex]);
  return (
    <section
      id="about"
      className="py-4 px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">

        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">

          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-2">
            Hi, I am
          </h1>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Praveen Kumar
          </h2>

          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#8245ec]">

            <span className="text-white">I am a </span>
            <span>{text}
              <span className="animate-pulse text-[#8245ec]">|</span>
            </span>



          </h3>
          {/*About Paragraph*/}

          <br/>
<p className="text-gray-300 text-base md:text-lg leading-8 max-w-[520px]">
  I'm <span className="text-white font-semibold">Praveen Kumar</span>, a
  Computer Science Engineering student at Quantum University, passionate
  about developing modern and scalable web applications. I work with
  <span className="text-purple-400 font-semibold"> Java, Spring Boot, MySQL, and React.js</span>,
  focusing on full-stack development, problem-solving, and building
  real-world projects with clean and efficient code.
</p>
{/*adding the resume button*/}
<a 
href={resume}
target='_blank'
rel='noopener noreferrer'
className='inline-block text-white py-3 px-8 rounded-full  mt-5 text-lg font-bold transition duration-300 transform hover:scale'
style={{
  background:'linear-gradient(90deg,#8245ec,#a855f7)',
  boxShadow:'0 0 2px #8245ec, 0 0 40px #8245ec',

}}>DOWNLOAD CV</a>
          

        </div>
        {/*Right Side for adding the Photo in hero section*/}
        <div className='md:w-1/2 flex justify-center md:justify-end md:translate-x-8 lg-translate-x-16'>
        <Tilt
    tiltMaxAngleX={20}
    tiltMaxAngleY={20}
    perspective={1000}
    scale={1.05}
    transitionSpeed={1000}
    gyroscope={true}
    className="w-64 h-64 sm:w-80 sm:h-80 md:w-[30rem] md:h-[30rem]"
  >
    <div className="w-full h-full rounded-full overflow-hidden border-4 border-purple-700 shadow-[0_0_30px_rgba(130,69,236,0.5)]">

      <img
        src={portfolioImage1}
        alt="Praveen Kumar"
        className="w-full h-full object-cover object-center"
      />

    </div>
  </Tilt>

        </div>

      </div>
    </section>
  );
};

export default About;
