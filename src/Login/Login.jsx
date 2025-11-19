import React from 'react'
import LoginForm from './Form'
import Form from './Form'
import Logo from '../UIs/Logo'

function Login() {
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
        <Form type='login'/>
      </div>

      </div>
    </div>
  )
}

export default Login
