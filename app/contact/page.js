"use client"
import React from 'react'
import Link from 'next/link'
import { useEffect } from 'react'
import { toast } from 'react-toastify'

const Contact = () => {
    useEffect(() => {
        toast.dismiss()
        const timer = setTimeout(() => {
            toast("🗨️ Open To Discussion!")
        }, 3000);

        return () => {
            clearTimeout(timer);
            toast.dismiss()
        }
    }, [])

    return (
        <div className="h-auto md:h-[87vh] bg-[#30232f] text-[#b7c29a] text-shadow-2xs text-shadow-[#fffbe4] font-pixelify flex-1">
            <div className=" w-[66vw]  mx-auto my-5 flex flex-col items-center  border-white rounded-xl mb-6">
                <div className="text-3xl text-center mb-2 font-semibold text-[#c5aebf]">CONTACT</div>
                <div className="character-jump">
                    <div className="character-sprite"></div>
                </div>
                <div className="text-3xl mt-2 font-semibold w-full text-[#986d86] text-center">LET'S WORK TOGETHER<span className="text-[#935656] text-shadow-[#fffbe4] text-shadow-2xs"></span></div>
            </div>

            <div className=' grid  grid-cols-1 gap-3 gap-y-3.5 p-2 md:w-[40%] w-[88%] h-auto mx-auto mb-6'>

                <div className="bg-[#403343] hover:bg-[#514052] text-shadow-none text-[#e5dcc5] px-3 py-2 overflow-hidden rounded-xl w-full flex flex-col gap-4 h-auto border border-[#4b5844] hover:shadow-xl cursor-pointer">
                    <div className='flex gap-2 items-center '>
                        <span
                            role="img"
                            aria-label="mail-icon"
                            className="inline-block w-10 h-10 bg-[#d5a6b8]"
                            style={{
                                WebkitMask: "url(/mail.svg) no-repeat center / contain bg-red-800",
                                mask: "url(/mail.svg) no-repeat center / contain",
                            }}
                        />
                        <span className=" text-2xl font-semibold font-poppins ">EMAIL ME</span>
                    </div>
                    <div className=' w-[90%] h-auto items-center p-1 flex flex-col text-[#] mx-auto mb-1 gap-2'>
                        <h2 className='text-xl font-semibold font-mono'>natsudev6141@proton.me</h2>
                        <Link
                            href={"https://mail.google.com/mail/?view=cm&fs=1&to=natsudev6141@proton.me&su=Project%20Enquiry"}
                            target={"_blank"}
                            rel={"noopener noreferrer"}
                        >
                            <button type="button" className="text-[#fffbe4] bg-[#d5a6b8] cursor-pointer box-border border border-default-medium hover:bg-[#da93ae]  shadow-xs font-sans font-semibold  leading-5 rounded-xl text-sm px-4 py-2.5 focus:outline-none flex items-center justify-center gap-2"><span>SEND AN EMAIL</span><img src="/send.svg" alt="send-icon" width={24} /></button>
                        </Link>
                        <div className='flex w-full mt-1 items-center justify-end gap-2'><img src="/green.svg" alt="green-dot" width={12} /><span>OPEN TO NEW PROJECTS</span></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact
