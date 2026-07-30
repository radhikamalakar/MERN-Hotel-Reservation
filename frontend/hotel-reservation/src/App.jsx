import React from 'react';
import Navbar from './components/Navbar';
import {Routes, Route} from 'react-router-dom';
import HomePage from './pages/HomePage';
import HotelDetails from './pages/HotelDetails';
import Footer from './components/Footer';


export const backendUrl = "http://localhost:4000"

const App = () => {
  return (
    <div>

    <Navbar />

    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/room/:id' element={<HotelDetails />} />
    </Routes>

    <Footer />
     </div>
  )
}

export default App;
