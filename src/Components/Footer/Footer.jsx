import React from 'react'
import { FaFacebook,FaGithub,FaInstagram,FaYoutube } from 'react-icons/fa';
const Footer = () => {
  const handleClick=(sectionId)=>{
    const section=document.getElementById(sectionId);
    if(section){
      section.scrollIntoView({behavior:"smooth"})
    }
  };
  return (
  <footer className='text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]'>
    <div className='container mx-auto text-center'>
      <h2 className='text-xl font-semibold text-purple-500'>Praveen Kumar</h2>
      
      {/*we want the navigation links on the footer*/}


      <nav className='flex flex-wrap justify-center space-x-4 sm:space-x mt-4'>
        {[
          {name:"About", id:"about"},
          {name:"Skills", id:"skills"},
          {name:"Learning",id:"experience"},
          {name:"Projects", id:"work"},
          {name:"Education",id:"education"},
        ].map((item,index)=>(
          <button 
          key={index}
          onClick={()=>handleClick(item.id)}
          className='hover:text-purple-500 text-sm sm:text-base my-1  flex flex-row gap-8'>{item.name}</button>
        ))
        }
      </nav>

      {/*next move to the icons for the footer part*/}
      <div className='flex flex-wrap justify-center space-x-4  mt-4'>
          {
            [
              {icon:<FaFacebook/>, link:"https://www.facebook.com/share/1FyVyu4y8R/"},
               {icon:<FaInstagram/>, link:"https://www.instagram.com/praveen_rajput079447?knvt=MXVxcG02dWRnd2p4dg=="},
                {icon:<FaYoutube/>, link:"https://youtube.com/@praveenrajput7052?si=ebtNA0apZf9Ixmuw"},
               {icon:<FaGithub/>,link:"https://github.com/Praveen-rajput-d"}

            ].map((item,index)=>(
              <a key={index}
              href={item.link}
              target='_blank'
              rel='noopener noreferrer'
              className='text-xl hover:text-purple-500 transition-transform transform hover:scale-110'>
                {item.icon}
              </a>
            ))
          }
      </div>

      <a className='text-sm text-gray-400 mt-6'>
        @ 2026 Praveen Kumar. All rights reserved.
      </a>
    </div>
  </footer>
  )
}

export default Footer