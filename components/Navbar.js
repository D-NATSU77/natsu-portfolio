import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className='max-h-12 bg-dark-brown flex items-center py-2 max-w-full justify-center shrink-0'>
            <ul className='flex md:gap-12 gap-6 overflow-visible items-center'>
                <li className='relative group'>
                  <Link href={"/"}> <img src="/home.svg" alt="home_icon" width={30}/><span className='bg-gray-700 text-white rounded-lg absolute top-8 font-base font-mono font-semibold p-px  group-hover:opacity-100 transition-opacity ease-in-out duration-300 opacity-0 border-2'>HOME</span></Link>
                  </li>
                <li className='relative group'>
                  <Link href={"/projects"}><img src="project.svg" alt="project_icon" width={30}/><span className='bg-gray-700 text-white rounded-lg absolute top-8 font-base font-mono font-semibold p-px  group-hover:opacity-100 transition-opacity ease-in-out duration-300 opacity-0 border-2'>PROJECTS</span></Link>
                  </li>
                <li className='relative group'>
                  <Link href={"/services"}><img src="service.svg" alt="service_icon" width={30}/><span className='bg-gray-700 text-white rounded-lg absolute top-8 font-base font-mono font-semibold p-px  group-hover:opacity-100 transition-opacity ease-in-out duration-300 opacity-0 border-2'>SERVICES</span></Link>
                  </li>
                <li className='relative group'>
                  <Link href={"/skills"}><img src="skill.svg" alt="skill_set_icon" width={30}/><span className='bg-gray-700 text-white rounded-lg absolute top-8 font-base font-mono font-semibold p-px  group-hover:opacity-100 transition-opacity ease-in-out duration-300 opacity-0 border-2 ' >SKILLS</span></Link>
                  </li>
                <li className='relative group'>
                  <Link href={"/contact"}><img src="message.svg" alt="contact_icon" width={30}/><span className='bg-gray-700 text-white rounded-lg absolute top-8 font-base font-mono font-semibold p-px  group-hover:opacity-100 transition-opacity ease-in-out duration-300 opacity-0 border-2'>CONTACT</span></Link>
                  </li>
            </ul>
    </nav>
  )
}

export default Navbar
