// import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import  RoomContextProvider from './context/RoomContext.jsx'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById('root')).render(
 <RoomContextProvider>
    <BrowserRouter>
      <App />
       <ToastContainer
    position="top-right"
    autoClose={3000}
    theme="light"
  />
    </BrowserRouter>
 </RoomContextProvider>
)
