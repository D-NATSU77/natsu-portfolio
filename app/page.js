"use client"

import React from 'react'
import { useEffect } from 'react'
import { toast } from 'react-toastify'


export default function Home() {
  // toast("👋 Welcome, Explore Well!")
  useEffect(() => {
    toast.dismiss()
    const timer = setTimeout(() => {
      toast("👋 Welcome, Explore Well!")
    }, 1000);

    return () => {
      clearTimeout(timer);
      toast.dismiss()
    }
  }, [])


  // const username = process.env.NEXT_PUBLIC_USER_NAME;
  // console.log(username)
  return (
    <div className="h-[87vh] bg-[#302326] flex justify-center items-center text-[#fffbe4] font-pixelify text-shadow-2xs  text-shadow-[#000000]">
      <div className=" w-[60vw] mx-auto my-20 flex flex-col items-center  border-white rounded-xl mb-32 text-shadow-2xs text-shadow-black">
        <div className="text-4xl mb-2 text-center font-semibold">Hey There!</div>
        <div className="character-jump">
          <div className="character-sprite"></div>
        </div>
        <div className="text-4xl text-center mt-2 font-semibold">I am <span className="text-[#935656] text-shadow-[#fffbe4] text-shadow-2xs">NATSU</span></div>
        <div className="text-xl font-medium text-[#aa7a7a] md:w-[90%] w-full text-center mt-2">I am a FullStack WebDeveloper, and Can Create Simple Responsive and Working Website for MultiPurpose Use</div>
      </div>

    </div>
  );
}
