import React from 'react'
import { FaPlus } from "react-icons/fa6";
import Table from './Table';
//import { Pagination } from '@mantine/core';
import InputSection from './InputSection';
import PaginationComp from './Pagination';

export default function Main() {
  return (
    <div className='flex flex-col justify-between'>
     {/*wraping input and tables , first three divs are here */}
     <div className='w-full'>
        <div className='w-full'>
        <InputSection/>
     </div>
     
    <div className='mt-3'>
        <Table/>
        
        
    </div>
    
         </div>

    {/* pagination here */}
    <div className='mt-38'>
    <PaginationComp/>
    </div> 
    </div>
  )
}
