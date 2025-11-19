import React from 'react'

export default function Profile() {
  return (
    <>
    <div className='h-[50px] w-[50px] ml-2 rounded-4xl bg-amber-200' >
            <img className='object-contain  w-[50px] h-[50px] rounded-4xl' src='./images/mypic.jpg' alt='myimg' />
        </div>
        <div className='text-white  ml-6'>
            <p className='font-bold'>Tim Cook</p>
            <p>timcook@force.com</p>
        </div>
    </>
  )
}
