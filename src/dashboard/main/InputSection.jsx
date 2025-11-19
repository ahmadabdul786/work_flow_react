import React from 'react'

function InputSection() {
  return (
    <>
    <div>
        <p className='text-3xl font-semibold'>Configuration</p>
    </div>
    <div className=' w-full mt-4 border rounded-xl border-blue-800'>
        <input className='w-full border-black p-5' type='text' placeholder='Vous cherchez quel utilisateur ...' />
    </div>
    <div className='mt-4'>
        <button  className='p-4 rounded-2xl bg-[#4763E4] text-white'>
            Ajouter un utilisateur
            +

        </button>
       
    </div>
    </>
  )
}

export default InputSection
