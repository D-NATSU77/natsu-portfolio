"use client"
import React from 'react'
import { useEffect } from 'react'
import { toast } from 'react-toastify'

const skills = () => {
    useEffect(() => {
            toast.dismiss()
            const timer = setTimeout(() => {
                   toast("💻 Learning Never Stops!")
               }, 1000);
   
               return () => {
                   clearTimeout(timer);
                   toast.dismiss()
               }
           }, [])
    return (
        <div className="h-auto bg-[#252b22] text-[#b7c29a] text-shadow-2xs text-shadow-[#fffbe4] font-pixelify flex-1">
            <div className=" md:w-[66vw] w-[80vw] mx-auto my-5 flex flex-col items-center  border-white rounded-xl mb-6">
                <div className="text-3xl mb-2 font-semibold text-center">SKILL SET</div>
                <div className="character-jump">
                    <div className="character-sprite"></div>
                </div>
                <div className="text-3xl mt-2 font-semibold w-full text-[#879477]  text-center">Technologies,Tools And Software I Work With<span className="text-[#935656] text-shadow-[#fffbe4] text-shadow-2xs"></span></div>
            </div>

            <div className=' grid  grid-cols-1 gap-3 gap-y-3.5 p-2 md:w-[64%] w-[80%] h-auto mx-auto mb-6'>

                <div className="bg-[#343d30] hover:bg-[#3e4938] text-shadow-none text-[#e5dcc5] px-3 py-2 overflow-hidden rounded-xl w-full flex flex-col gap-4 h-auto border border-[#4b5844] duration-100 transition-all ease-out hover:scale-[1.03] hover:shadow-xl cursor-pointer">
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

                    </div>
                </div>

                {/* Backend */}
                <div className="bg-[#343d30] hover:bg-[#3e4938] text-shadow-none text-[#e5dcc5] px-3 py-2 overflow-hidden rounded-xl w-full flex flex-col gap-4 h-auto border border-[#4b5844] duration-100 transition-all ease-out hover:scale-[1.03] hover:shadow-xl cursor-pointer">
                    <span
                        role="img"
                        aria-label="server-icon"
                        className="inline-block w-10 h-10 bg-[#c2a47e]"
                        style={{
                            WebkitMask: "url(/server.svg) no-repeat center / contain",
                            mask: "url(/server.svg) no-repeat center / contain",
                        }}
                    />
                    <h5 className=" text-2xl font-semibold font-poppins">Backend Development</h5>
                    <div className=' w-[90%] h-auto items-center p-1 flex flex-wrap text-[#b7b99d] mx-auto gap-3'>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/nodejs.svg" alt="nodejs-icon" width={27} /><span>NODEJS</span></div>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/expressjs.svg" alt="expressjs-icon" width={27} /><span>EXPRESSJS</span></div>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-2 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/npm.svg" alt="npm-icon" width={26} /><span>NPM</span></div>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-2 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/nextauth.png" alt="nextauth-icon" width={26} /><span>NEXTAUTH</span></div>
                    </div>
                </div>

                {/* DATABASE */}
                <div className="bg-[#343d30] hover:bg-[#3e4938] text-shadow-none text-[#e5dcc5] px-3 py-2 overflow-hidden rounded-xl w-full flex flex-col gap-4 h-auto border border-[#4b5844] duration-100 transition-all ease-out hover:scale-[1.03] hover:shadow-xl cursor-pointer">
                    <span
                        role="img"
                        aria-label="database-icon"
                        className="inline-block w-10 h-10 bg-[#c2a47e]"
                        style={{
                            WebkitMask: "url(/database.svg) no-repeat center / contain",
                            mask: "url(/database.svg) no-repeat center / contain",
                        }}
                    />
                    <h5 className=" text-2xl font-semibold font-poppins">Database Management</h5>
                    <div className=' w-[90%] h-auto items-center p-1 flex flex-wrap text-[#b7b99d] mx-auto gap-3'>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/mongodb.svg" alt="mongodb-icon" width={27} /><span>MONGODB</span></div>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/mongoose.svg" alt="mongoose-icon" width={27} /><span>MONGOOSE</span></div>
                    </div>
                </div>

                {/* Deployment */}
                <div className="bg-[#343d30] hover:bg-[#3e4938] text-shadow-none text-[#e5dcc5] px-3 py-2 overflow-hidden rounded-xl w-full flex flex-col gap-4 h-auto border border-[#4b5844] duration-100 transition-all ease-out hover:scale-[1.03] hover:shadow-xl cursor-pointer">
                    <span
                        role="img"
                        aria-label="deployment-icon"
                        className="inline-block w-10 h-10 bg-[#c2a47e]"
                        style={{
                            WebkitMask: "url(/skillset/server.svg) no-repeat center / contain",
                            mask: "url(/skillset/server.svg) no-repeat center / contain",
                        }}
                    />
                    <h5 className=" text-2xl font-semibold font-poppins">Deployment And Infrastructure</h5>
                    <div className=' w-[90%] h-auto items-center p-1 flex flex-wrap text-[#b7b99d] mx-auto gap-3'>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/linux.svg" alt="linux-icon" width={26} /><span>LINUX</span></div>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-2 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/vps.svg" alt="vps-icon" width={26} /><span>VPS</span></div>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-2 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/nginx.svg" alt="nginx-icon" width={26} /><span>NGINX</span></div>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/pm2.svg" alt="pm2-icon" width={26} className='cover' /><span>PM2</span></div>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/oracle.svg" alt="oracle-icon" width={26} className='cover' /><span>ORACLE</span></div>
                    </div>
                </div>

                {/* Development */}
                <div className="bg-[#343d30] hover:bg-[#3e4938] text-shadow-none text-[#e5dcc5] px-3 py-2 overflow-hidden rounded-xl w-full flex flex-col gap-4 h-auto border border-[#4b5844] duration-100 transition-all ease-out hover:scale-[1.03] hover:shadow-xl cursor-pointer">
                    <span
                        role="img"
                        aria-label="development-icon"
                        className="inline-block w-10 h-10 bg-[#c2a47e]"
                        style={{
                            WebkitMask: "url(/development.svg) no-repeat center / contain",
                            mask: "url(/development.svg) no-repeat center / contain",
                        }}
                    />
                    <h5 className=" text-2xl font-semibold font-poppins">Devlopment And Design</h5>
                    <div className=' w-[90%] h-auto items-center p-1 flex flex-wrap text-[#b7b99d] mx-auto gap-3'>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/git.svg" alt="git-icon" width={26} /><span>GIT</span></div>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-2 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/github.svg" alt="github-icon" width={26} /><span>GITHUB</span></div>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-2 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/figma.svg" alt="figma-icon" width={26} /><span>FIGMA</span></div>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/postman.svg" alt="postman-icon" width={26} /><span>POSTMAN</span></div>
                        <div className='bg-[#fffbe4] w-fit px-2 py-1.5 border border-[#4b5844] rounded xl flex gap-1 text-xl items-center justify-center text-shadow-2xs text-shadow-[#000000]'><img src="/skillset/vscode.svg" alt="vscode-icon" width={26} /><span>VS CODE</span></div>
                    </div>
                </div>



            </div>


        </div>
    )
}

export default skills
