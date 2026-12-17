import React from 'react'

const Footer = () => {
  return (
    <div className='bg-[#231719] text-[#fffbe4] hover:text-[#935656] flex md:justify-between justify-center font-mono font-semibold items-center md:text-base text-sm md:px-6 px-3 h-10 sticky top-[100vh]'>
      <span>&copy; 2026 All Rights Reserved</span>
      <span className='hidden md:inline'>Made With Care ❤️</span>
    </div>
  )
}

export default Footer