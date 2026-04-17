import React from 'react'
import Sidebar from '../Components/Sidebar/Sidebar'
import Search from "../Components/Search/Search"
import Usercard from '../Components/User_Card/Usercard'

const User = () => {
  return (
    <div className='flex w-full h-full bg-gray-100'>
      <Sidebar />
      <div className='w-full '>
        <div className='h-[20%] w-full border-2 border-black flex items-center justify-center'>
          <Search />
        </div>
        <div className='w-full h-[80vh] overflow-scroll'>
          <div className=''>
            <Usercard />

          </div>
          
        </div>

      </div>

    </div>
  )
}

export default User