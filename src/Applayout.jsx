import React from 'react'
import { DashBoardLayout } from './dashboard/DashBoardLayout'
import Login from './Login/Login'
import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css';
function Applayout() {
  return (
    <div>

      <MantineProvider>
       <DashBoardLayout/>
      </MantineProvider>
      
      
    </div>
  )
}

export default Applayout
