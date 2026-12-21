"use client"
import React from 'react'
import { useEffect } from 'react'
import { toast } from 'react-toastify'

const projects = () => {
     useEffect(() => {
         toast.dismiss()
         const timer = setTimeout(() => {
                toast("💼 Do Visit All Featured Website!")
            }, 1000);

            return () => {
                clearTimeout(timer);
                toast.dismiss()
            }
        }, [])

  return (
     <div className="h-[87vh] bg-[#29231f] text-[#d2a77d] text-shadow-2xs text-shadow-[#fffbe4] font-pixelify flex-1 ">
            <div className=" w-[66vw]  mx-auto my-5 flex flex-col items-center  border-white rounded-xl mb-6">
                <div className="text-3xl mb-2 font-semibold">PROJECTS</div>
                <div className="character-jump">
                    <div className="character-sprite"></div>
                </div>
                <div className="text-3xl mt-2 font-semibold w-full text-center text-[#a98263] ">Websites I Built And Designed<span className="text-[#935656] text-shadow-[#fffbe4] text-shadow-2xs"></span></div>
            </div>

            <div className='w-[96%] bg-[#3a3029] h-[50vh] mx-auto rounded-xl border border-[#594638] hover:bg-[#493b30] p-3 mb-6'>
                <h2 className='font-sans text-xl  text-shadow-2xs text-shadow-[#000000]'>PROJECTS ARE COMING SOON...</h2>
            <div className=' grid  grid-cols-1 gap-3 gap-y-3.5 p-2 w-[64%] h-auto mx-auto mb-6'>

                {/* <div className="bg-[#343d30] hover:bg-[#3e4938] text-shadow-none text-[#e5dcc5] px-3 py-2 overflow-hidden rounded-xl w-full flex flex-col gap-4 h-auto border border-[#4b5844] duration-100 transition-all ease-out hover:scale-[1.03] hover:shadow-xl cursor-pointer">
                    <span
                        role="img"
                        aria-label="skill-icon"
                        className="inline-block w-10 h-10 bg-[#c2a47e]"
                        style={{
                            WebkitMask: "url(/skill.svg) no-repeat center / contain",
                            mask: "url(/skill.svg) no-repeat center / contain",
                        }}
                    />
                    <h5 className=" text-2xl font-semibold font-poppins">Frontend Development</h5>
                    <div className=' w-[90%] h-auto items-center p-1 flex flex-wrap text-[#b7b99d] mx-auto gap-3'>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/html.svg" alt="html-icon" width={26} /><span>HTML</span></div> 
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/css.svg" alt="css-icon" width={26} /><span>CSS</span></div> 
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-2 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/javascript.svg" alt="javascript-icon" width={26} /><span>JAVASCRIPT</span></div> 
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/react.svg" alt="react-icon" width={27} /><span>REACT</span></div> 
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/nextjs.svg" alt="nextjs-icon" width={26} /><span>NEXTJS</span></div> 
 
                    </div> */}
                {/* </div> */}

               
                
            </div>            


            </div>
        </div>
  )
}

export default projects
