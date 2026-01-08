import { Instagram, Linkedin, PhoneCall } from 'lucide-react'
import React from 'react'

function TopBar() {
  return (
    <div className='bg-red-500 w-full flex h-9 text-white md:px-4 md:py-2'>
      <p className='md:text-[16px] md:font-bold  text-[13px] flex justify-center items-center mx-auto md:absolute md:left-3'>Appointment based only Monday to Saturday (10 AM – 6 PM)</p>


      <div className='md:flex gap-5 absolute right-5 hidden'>
        <p className='flex font-bold'> <PhoneCall /> +91 7383034778</p>
        <p className='font-bold'><Linkedin /></p>
        <p className='font-bold'><Instagram /></p>
      </div>


    </div>
  )
}

export default TopBar