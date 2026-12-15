import React from 'react'

const Navbar = () => {
  return (
    <nav className='h-12 bg-dark-brown flex items-center justify-center'>
            <ul className='flex gap-12 overflow-visible items-center'>
                <li className='relative group'><img src="home.svg" alt="home_icon" width={30}/><span className='bg-gray-700 text-white rounded-lg absolute top-8 font-base font-mono font-semibold p-px  group-hover:opacity-100 transition-opacity ease-in-out duration-300 opacity-0 border-2'>HOME</span></li>
                <li className='relative group'><img src="project.svg" alt="project_icon" width={30}/><span className='bg-gray-700 text-white rounded-lg absolute top-8 font-base font-mono font-semibold p-px  group-hover:opacity-100 transition-opacity ease-in-out duration-300 opacity-0 border-2'>PROJECTS</span></li>
                <li className='relative group'><img src="service.svg" alt="service_icon" width={30}/><span className='bg-gray-700 text-white rounded-lg absolute top-8 font-base font-mono font-semibold p-px  group-hover:opacity-100 transition-opacity ease-in-out duration-300 opacity-0 border-2'>SERVICES</span></li>
                <li className='relative group'><img src="skill.svg" alt="skill_set_icon" width={30}/><span className='bg-gray-700 text-white rounded-lg absolute top-8 font-base font-mono font-semibold p-px  group-hover:opacity-100 transition-opacity ease-in-out duration-300 opacity-0 border-2 ' >SKILLS</span></li>
                <li className='relative group'><img src="message.svg" alt="contact_icon" width={30}/><span className='bg-gray-700 text-white rounded-lg absolute top-8 font-base font-mono font-semibold p-px  group-hover:opacity-100 transition-opacity ease-in-out duration-300 opacity-0 border-2'>CONTACTS</span></li>
            </ul>
    </nav>
  )
}

export default Navbar
