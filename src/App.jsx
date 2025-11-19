import React from 'react'
import Applayout from './Applayout'
import Login from './Login/Login'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { DashBoardLayout } from './dashboard/DashBoardLayout'
import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css';
import SignUp from './signUp/SignUp'
import Main from './dashboard/main/Main'
const router = createBrowserRouter([
  {
    path:'/',
    element: 
          <MantineProvider>
           <DashBoardLayout/>
          </MantineProvider> ,
          children:[
            {
              path:'/',
              element:<Main/>
            },
            {
              path:'/login',
              element:<Login/>
            },
            {
              path:'/signup',
              element:<SignUp/>
            }
          ]
  },
  {
 path:'/login',
 element:<Login/>
  },
  {
 path:'/signup',
 element:<SignUp/>
  }
])

function App() {
  return (
    <RouterProvider router={router}/>
  )
}

export default App
