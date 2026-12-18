"use client"
import React from 'react'
import { useEffect } from 'react'
import { toast } from 'react-toastify'

const services = () => {
      useEffect(() => {
                toast.dismiss()
                const timer = setTimeout(() => {
                       toast("🛠️ Let's Build Something!")
                   }, 1000);
       
                   return () => {
                       clearTimeout(timer);
                       toast.dismiss()
                   }
               }, [])

    return (
        <div className="h-auto bg-[#18232b] text-[#243b46] text-shadow-2xs text-shadow-[#fffbe4] font-pixelify flex-1">
            <div className=" md:w-[60vw] w-[80vw] mx-auto my-5 flex flex-col items-center  border-white rounded-xl mb-6">
                <div className="text-3xl mb-2 text-center font-semibold">SERVICES</div>
                <div className="character-jump">
                    <div className="character-sprite"></div>
                </div>
                <div className="text-3xl mt-2 text-center font-semibold">Work I Can Do For The Employer<span className="text-[#935656] text-shadow-[#fffbe4] text-shadow-2xs"></span></div>
            </div>

            <div className=' grid md:grid-cols-2 grid-cols-1 gap-3 gap-y-3.5 p-2 md:w-[68%] sm:w-[72%] w-[80%] h-auto mx-auto mb-6'>

                <div className="bg-[#243b46] hover:bg-[#354e5a] text-shadow-none text-[#fffbe4] p-2 overflow-hidden rounded-xl w-full flex flex-col gap-4 h-auto border border-[#b58c72] duration-100 transition-all ease-out hover:scale-[1.03] hover:shadow-xl cursor-pointer">
                    <img src="monitor.svg" alt="monitor-icon" width={36} />
                    <h5 className=" text-2xl font-semibold font-serif">Website Development</h5>
                    <p className="text-lg text-[#a6b9a1] font-normal  font-sans w-[85%] ">Responsive, Modern Website Designed for Your Needs</p>
                </div>


                <div className="bg-[#243b46] hover:bg-[#354e5a] text-shadow-none text-[#fffbe4] p-2 overflow-hidden rounded-xl w-full flex flex-col gap-4 h-auto border border-[#b58c72] duration-100 transition-all ease-out hover:scale-[1.03] hover:shadow-xl cursor-pointer">
                    <img src="server.svg" alt="server-icon" width={36} />
                    <h5 className=" text-2xl font-semibold font-serif">Backend Development</h5>
                    <p className="text-lg text-[#a6b9a1] font-normal  font-sans w-[85%] ">Server-side logic, Rest APIs and authentication</p>
                </div>


                <div className="bg-[#243b46] hover:bg-[#354e5a] text-shadow-none text-[#fffbe4] p-2 overflow-hidden rounded-xl w-full flex flex-col gap-4 h-auto border border-[#b58c72] duration-100 transition-all ease-out hover:scale-[1.03] hover:shadow-xl cursor-pointer">
                    <img src="database.svg" alt="database-icon" width={36} />
                    <h5 className=" text-2xl font-semibold font-serif">Database Integration</h5>
                    <p className="text-lg text-[#a6b9a1] font-normal  font-sans w-[85%] ">Organised and reliable data management</p>
                </div>


                <div className="bg-[#243b46] hover:bg-[#354e5a] text-shadow-none text-[#fffbe4] p-2 overflow-hidden rounded-xl w-full flex flex-col gap-4 h-auto border border-[#b58c72] duration-100 transition-all ease-out hover:scale-[1.03] hover:shadow-xl cursor-pointer">
                    <img src="cloud.svg" alt="cloud-icon" width={36} />
                    <h5 className=" text-2xl font-semibold font-serif">Deployment</h5>
                    <p className="text-lg text-[#a6b9a1] font-normal  font-sans w-[85%] ">Getting websites online and ready to use</p>
                </div>

               

            </div>

            
        </div>
    )
}

export default services

{/* <div className="cards-box bg-red-300 w-[62%] flex flex-wrap mx-auto items-center gap-10">

    <div  className="bg-[#243b46] text-shadow-none text-[#fffbe4] p-2 md:p-3 rounded-xl w-[45%] flex flex-col gap-4 h-50 border border-[#b58c72]">
        <img src="monitor.svg" alt="monitor-icon" width={36}/>
        <h5 className=" text-2xl font-semibold font-serif">Website Development</h5>
        <p className="text-lg text-[#a6b9a1] font-normal  font-sans w-[85%] ">Responsive, Modern Website Designed for Your Needs</p>
    </div>
</div> */}