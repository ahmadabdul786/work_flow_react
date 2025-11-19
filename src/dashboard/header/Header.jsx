import React from 'react'
import { FaChevronRight } from "react-icons/fa";
import { IoMdNotificationsOutline } from "react-icons/io";

function Header() {
  return (
    <div className='flex items-center justify-between w-full'>
      <div className='flex gap-2 font-bold items-center'>
        <p className='text-[#71717A] '>Utilisateurs</p>
        <FaChevronRight color='#71717A' />
        <p className='text-[#4658AC]'>Liste des utilisateurs</p>
        

      </div>
      <div>
        <IoMdNotificationsOutline size={22}/>

      </div>
    </div>
  )
}

export default Header
