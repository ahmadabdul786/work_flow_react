import React from 'react'

function TableRows({data}) {
    
  return (
    <>
    <tr className="odd:bg-white even:bg-gray-50 hover:bg-indigo-50/50">
          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{data.rowData.Name}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{data.rowData.PreName}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{data.rowData.PreName}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{data.rowData.PreName}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{data.rowData.PreName}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            <div className='flex '>
              <button className="px-6 py-2 text-indigo-600 bg-white
                                  font-semibold rounded-2xl shadow-md
                                 hover:bg-indigo-700 hover:text-white focus:outline-none focus:ring-2
                                 focus:ring-indigo-500 focus:ring-opacity-75 transition
                                   duration-150 ease-in-out"
                     >
                                   Suspend
                        </button>
            
              <button className="px-6 py-2 bg-red-600 text-white
                                  font-semibold rounded-2xl shadow-md
                                 hover:bg-red-700 focus:outline-none focus:ring-2
                                 focus:ring-red-500 focus:ring-opacity-75 transition
                                   duration-150 ease-in-out"
                     >
                                   Delete
                        </button>
            </div>
          </td>
          </tr>
    </>
  )
}

export default TableRows
