import React, { useRef, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import emailjs from '@emailjs/browser'
const contact = () => {
  const form=useRef();
  const[sent,setSent]=useState(false);
  const emailSend=(e)=>{
    e.preventDefault();

    emailjs
    .sendForm(
      "service_90bjcrm",
      "template_p7iyado",
    
     form.current,
     "REXSZdBvsTZSDAQQc"
     

    ).then(
      ()=>{
        setSent(true);
        form.current.reset();
        toast.success("Message sent Successfully!",
          {
            position:"top-right",
            autoClose:3000,
            hideProgressBar:false,
            closeOnClick:true,
            pauseOnHover:true,
            draggable:true,
            theme:'dark',
          }
        );
      },
      (error)=>{
        toast.error("Error Sending Message.",error);
        toast.error("failed to send message. Please Try Again.",
        {  position:"top-right",
          autoClose:3000,
          hideProgressBar:false,
          closeOnClick:true,
          pauseOnHovertrue,
          draggable:true,
          theme:'dark',
        }
        );
      }
    )
  }
  return (
<section
id="contact"
className="flex flex-col items-center justify-center py-24 px-[12vw] md:px-[7vw] lg:px-[20vw]">
  <ToastContainer/>
<div className='text-center mb-16'>
  <h2 className='text-4xl font-bold text-white'>CONTACT</h2>
  <div className='w-32 h-1 bg-purple-500 mx-auto mt-4'></div>
  <p className='text-gray-400 mt-4 text-lg font-semibold'>Let's connect and create something amazing together!</p>
</div>
{/*Contact form design*/}
<div className='mt-8 w-full max-w-md bg-[#0d081f] p-6 rounded-lg shadow-lg border border-gray-700'>
  <h3 className='text-xl font-semibold text-white text-center'>Connect With Me</h3>
  <form ref={form} onSubmit={emailSend}
  className='mt-4 flex flex-col space-y-4'>
  <input type="email" name='user_email' placeholder='Your Email'required 
  className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500'/>
  
    <input type="text" name='user_name' placeholder='Your Name'required 
  className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500'/>
    <input type="text" name='subject' placeholder='subject'required 
  className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500'/>
  <textarea name='message' placeholder='Message' rows="4"
  className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500'></textarea>
  {/*Send Button for sending information*/}
  <button type='submit'
  className='w-full bg-gradient-to-r from-purple-600 to-pink-500 py-3 text-white font-semibold rounded-md hover:opacity-90 transition'>SEND</button>
  </form>
</div>
</section>
  )
}

export default contact