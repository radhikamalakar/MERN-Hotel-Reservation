import React, { useEffect, useState } from 'react'
import { Routes, Route , Navigate} from 'react-router-dom'

import Sidebar from './Components/Sidebar.jsx'
import Login from './Components/Login.jsx'

import AddHotel from './pages/AddHotel.jsx'
import ListHotel from './pages/ListHotel.jsx'
import Reservation from './pages/Reservation.jsx'

import { backendUrl } from "./config";
import "react-toastify/dist/ReactToastify.css";

const App = () => {

  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
  }, [token])

  return (
    <div className='bg-white min-h-screen'>

      {
        !token ? (

          <Login setToken={setToken} />

        ) : (

          <div className='flex min-h-screen'>

            {/* LEFT SIDEBAR */}
            <Sidebar setToken={setToken} />

            {/* RIGHT MAIN CONTENT */}
            <div className='flex-1 px-8 py-8'>

              <Routes>

              <Route path="/" element={<Navigate to="/reservation" replace />} />

                <Route
                  path='/add'
                  element={<AddHotel token={token} />}
                />

                <Route
                  path='/list'
                  element={<ListHotel token={token} />}
                />

                <Route
                  path='/reservation'
                  element={<Reservation />}
                />

              </Routes>

            </div>

          </div>

        )
      }

    </div>
  )
}

export default App