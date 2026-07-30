import React from 'react'
import { NavLink } from 'react-router-dom'

import {
  MdAddCircleOutline,
  MdFormatListBulleted,
  MdEventNote,
  MdLogout
} from 'react-icons/md'


const Sidebar = ({ setToken }) => {

  const logout = () => {
    localStorage.removeItem('token')
    setToken('')
  }

  return (

    <div className='w-62.5 min-h-screen border-r border-gray-200 bg-white'>

      {/* LOGO / TITLE */}

      <div className='px-6 py-8 border-b border-gray-200'>

        <h1 className='text-2xl font-bold'>
          Deluxe Hotel
        </h1>

      </div>


      {/* MENU */}

      <div className='flex flex-col'>


        {/* ADD ROOM */}

        <NavLink
          to='/add'
          className={({ isActive }) =>
            `flex items-center gap-4 px-6 py-5 border-b border-gray-200 transition
            ${isActive ? 'bg-gray-50' : 'hover:bg-gray-50'}`
          }
        >

          <MdAddCircleOutline className='text-2xl' />

          <span className='text-gray-700'>
            Add Rooms
          </span>

        </NavLink>


        {/* ROOM LIST */}

        <NavLink
          to='/list'
          className={({ isActive }) =>
            `flex items-center gap-4 px-6 py-5 border-b border-gray-200 transition
            ${isActive ? 'bg-gray-50' : 'hover:bg-gray-50'}`
          }
        >

          <MdFormatListBulleted className='text-2xl' />

          <span className='text-gray-700'>
            Rooms List
          </span>

        </NavLink>


        {/* RESERVATIONS */}

        <NavLink
          to='/reservation'
          className={({ isActive }) =>
            `flex items-center gap-4 px-6 py-5 border-b border-gray-200 transition
            ${isActive ? 'bg-gray-50' : 'hover:bg-gray-50'}`
          }
        >

          <MdEventNote className='text-2xl' />

          <span className='text-gray-700'>
            Reservations
          </span>

        </NavLink>


        {/* LOGOUT */}

        <button
          onClick={logout}
          className='flex items-center gap-4 px-6 py-5 border-b border-gray-200 hover:bg-gray-50 transition text-left'
        >

          <MdLogout className='text-2xl' />

          <span className='text-gray-700'>
            Logout
          </span>

        </button>


      </div>

    </div>

  )
}

export default Sidebar