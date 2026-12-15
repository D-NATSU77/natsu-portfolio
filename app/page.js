"use client"

import Image from "next/image";

export default function Home() {
  const username = process.env.NEXT_PUBLIC_USER_NAME;
  console.log(username)
  return (
    <div className="h-[87vh] bg-[#302326] text-[#fffbe4] font-pixelify">
      <div className=" w-[60vw] mx-auto my-20 flex flex-col items-center  border-white rounded-xl mb-32 text-shadow-2xs text-shadow-black">
        <div className="text-3xl mb-2 font-semibold">Hey There!</div>
        <div className="character-jump">
          <div className="character-sprite"></div>
        </div>
        <div className="text-3xl mt-2 font-semibold">I am <span className="text-[#935656] text-shadow-[#fffbe4] text-shadow-2xs">{username}</span></div>
        <div className="text-lg font-medium text-[#aa7a7a] w-4/5 mt-2">I am a FullStack WebDeveloper, and Can Create Simple Responsive and Working Website for MultiPurpose Use</div>
      </div>
      <button type="button" className="text-shadow-black text-shadow-2xs text-heading mt-4 bg-[#935656] box-border border border-[#fffbe4] hover:bg-[#623e3e] focus:ring-2 focus:ring-neutral-tertiary font-semibold leading-5 rounded-xl text-sm px-4 py-2.5 focus:outline-none flex items-center hover:translate-0.5 cursor-pointer mx-auto gap-1"> <span>Scroll Down</span><img src="down.svg" alt="down_arrow" /></button>
    </div>
  );
}
