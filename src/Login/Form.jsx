import React from 'react'
import { Link } from 'react-router-dom'

function Form( {type}) {
    console.log(type);
  if(type==='login'){
    return (
    <form>
        <div className='mt-3'>
        <label htmlFor='username' >UserName</label>
        <input  className='block w-full p-3 outline-blue-400 rounded-2xl ring-blue-900 border border-blue-800 mt-3'  id='username' type='text' placeholder='userName' name=''/>
    
        </div>
        <div className='mt-3'>
        <label htmlFor='password' >Password</label>
        <input  
        className='block w-full p-3  outline-blue-400 rounded-2xl ring-blue-900 border border-blue-800 mt-3' 
         id='password' type='password' placeholder='password' name=''/>
        </div>
        <div className='my-4'>
            <p>
                forgotten password?

            </p>
        </div>
        <div>
            <button className="px-6 py-2 w-full bg-indigo-600 text-white
                                  font-semibold rounded-2xl shadow-md
                                 hover:bg-indigo-700 hover:text-white focus:outline-none focus:ring-2
                                 focus:ring-indigo-500 focus:ring-opacity-75 transition
                                   duration-150 ease-in-out"
                     >
                                   Login
            </button>
        </div>
        <div className='flex w-full justify-center mt-3'>
            <p>Don't have an account?</p>
            <Link className='text-blue-400 ml-2' to='/signup'>Sign up</Link>
        </div>
       </form>
  )
  }
  else if(type==='signup'){
    return (
    <form>
        <div className='mt-3'>
        <label htmlFor='username' >userName</label>
        <input  className='block w-full p-3 outline-blue-400 rounded-2xl ring-blue-900 border border-blue-800 mt-3'  id='username' type='text' placeholder='userName' name=''/>
    
        </div>
        
        <div className='mt-3 '>
        <label htmlFor='username' >Email</label>
        <input  
        className='block w-full p-3
         outline-blue-400 rounded-2xl
          ring-blue-900 border border-blue-800 mt-3'
            id='username' type='Email' placeholder='Jack@gmail.com' name=''/>
    
        </div>

        <div className='my-3'>
        <label htmlFor='password' >Password</label>
        <input  
        className='block w-full p-3  outline-blue-400 rounded-2xl ring-blue-900 border border-blue-800 mt-3' 
         id='password' type='password' placeholder='password' name=''/>
        </div>
        


        <div>
            <button className="px-6 py-2 w-full bg-indigo-600 text-white
                                  font-semibold rounded-2xl shadow-md
                                 hover:bg-indigo-700 hover:text-white focus:outline-none focus:ring-2
                                 focus:ring-indigo-500 focus:ring-opacity-75 transition
                                   duration-150 ease-in-out"
                     >
                                   signUp
            </button>
        </div>

       </form>
  )
  }
  

}

export default Form
