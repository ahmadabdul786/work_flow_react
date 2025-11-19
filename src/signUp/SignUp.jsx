import React from 'react'
import Form from '../Login/Form'
import Logo from '../UIs/Logo';

function SignUp() {
  return (
    <div className='h-full w-full flex justify-center mt-12 p-4'>
      {/* logo */}
      <div className='w-[40%]'>

    <div className='w-full h-14 justify-center items-center bg-[#0E1B6B] '>
        <div className='flex justify-center gap-3 text-white p-3'>
            <Logo/>
            <div>workFlow</div>
        </div>
      </div>
      <div  className='font-semibold text-xl w-full flex justify-center mt-2 py-4'>
        <p>
          Merci d'entrer vos informations de connexion
        </p>
      </div>
      <div>
        <Form type= 'signup'/>
      </div>

      </div>
    </div>
  )
}
export default SignUp;
