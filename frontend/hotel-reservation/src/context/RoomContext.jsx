import React, { createContext, useEffect, useState } from "react";
import { roomData } from '../assets/asset.js';
import axios from "axios"
import { backendUrl } from "../config";

export const RoomContext = createContext()

const RoomContextProvider = ({children}) => {

    const [rooms, setRooms] = useState(roomData);

   const fetchHotelRoom = async () =>{
    try {
        const response = await axios.get (`${backendUrl}/api/hotel/list`)
        if (response.data.success) {
            setRooms(response.data.hotels)

        } else {
            console.log(response.data.message)
        }
    } catch (error) {
      console.log(error);
    }
   }

useEffect(()=>{
    fetchHotelRoom()
},[])

    return(
        <RoomContext.Provider value={{rooms}}>
            {children}
        </RoomContext.Provider>
    );

};

export default RoomContextProvider;