import React from 'react'
import MenuItem from './MenuItem'
import Logo from '../../UIs/Logo'
import Profile from './Profile'

function SideBar() {
  return (
    <div className='w-full
     h-screen  bg-[url("./images/sidebarBg.png")] bg-fit  '>
     {/* logo */}
      <div className='w-full h-14 justify-center items-center bg-[#0E1B6B] '>
        <div className='flex justify-center gap-3 text-white p-3'>
            <Logo/>
            <div>workFlow</div>
        </div>
      </div>
      {/* dropDown */}
      <div className=''>
      <MenuItem/>
       </div>
      
      <div className=' flex w-full  h-14 mt-[302px]'>
        <Profile/>
      </div>
    </div>
  )
}

export default SideBar
