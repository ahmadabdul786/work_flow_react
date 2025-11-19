import React from 'react'
import TableRows from './TableRows';
export default function Table() {
  const contentHeadings =  ['Name','PreName','Email','TelePhone','Status','Actions'];
  const contentData = [
   { row:1,
    rowData:{
      Name:"Laptop X1",
      PreName:"$1200",
      Email:"In Stock",
      TelePhone:"$1200",
      Status:"$1200",
      
    }
  },
  { row:1,
    rowData:{
      Name:"Laptop X1",
      PreName:"$1200",
      Email:"In Stock",
      TelePhone:"$1200",
      Status:"$1200",
      
    }

  }
  ,
  { row:1,
    rowData:{
      Name:"Laptop X1",
      PreName:"$1200",
      Email:"In Stock",
      TelePhone:"$1200",
      Status:"$1200",
      
    }
    
  }
  ,
  { row:1,
    rowData:{
      Name:"Laptop X1",
      PreName:"$1200",
      Email:"In Stock",
      TelePhone:"$1200",
      Status:"$1200",
      
    }
    
  },
  { row:1,
    rowData:{
      Name:"Laptop X1",
      PreName:"$1200",
      Email:"In Stock",
      TelePhone:"$1200",
      Status:"$1200",
      
    }
    
  },
  { row:1,
    rowData:{
      Name:"Laptop X1",
      PreName:"$1200",
      Email:"In Stock",
      TelePhone:"$1200",
      Status:"$1200",
      
    }
    
  }
  ]
  // suppose you clicked on two at the pagination and then you will have 2 in a variable
  //and you want objects per page = 2

  const lastIndex = 2 * 2;
  //if you clicked on 3 then it will be 
  //const lastIndex = 2 * 3;

  const firstIndex = lastIndex -2;
  //i have hard coded the 2 but this will be lastIndex - first index 4-2 = 2 
  const dataToShow = contentData.slice(0,2);
  return (
    <div class="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
  <div class="overflow-x-auto">
    <table class="min-w-full divide-y divide-gray-300">
      <thead class="bg-gray-100">
        <tr>
          {contentHeadings.map((heading)=>{
            return <th class="px-6 py-3 text-left text-sm font-semibold text-gray-600">{heading}</th>
          })}
        </tr>
      </thead>

      <tbody class="bg-white divide-y divide-gray-200">
        
        {dataToShow.map((data)=>{
          
        return  <TableRows data= {data}/>
        })
      }
      </tbody>
    </table>
  </div>
</div>
  )
}
