import React, { useContext, useEffect, useState } from 'react'
import { backendUrl } from "../config";
import { useParams } from 'react-router-dom'
import { FaUtensils, FaWifi, FaTv, FaConciergeBell, FaSwimmingPool } from 'react-icons/fa'
import { RoomContext } from '../context/RoomContext'
import axios from 'axios'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const HomeDetails = () => {
  // const {rooms} = useContext(RoomContext);
  // const { id } = useParams();
  const { rooms } = useContext(RoomContext);
  const { id } = useParams();

  const [room, setRoom] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkin: "",
    checkout: "",
    guests: "1",
    roomName: "",
    roomId: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !formData.name ||
    !formData.email ||
    !formData.phone ||
    !formData.checkin ||
    !formData.checkout
  ) {
    toast.error("Please fill all fields");
    return;
  }

  try {
    const response = await axios.post(
      `${backendUrl}/api/reservations/create`,
      formData
    );

    toast.success("Reservation Successful!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      checkin: "",
      checkout: "",
      guests: "1",
      roomName: room.name,
      roomId: room._id,
    });

  } catch (error) {
    console.log(error);

    toast.error(
      error.response?.data?.message || "Reservation Failed"
    );
  }
};

  useEffect(() => {

    const fetchRoomDetails = async () => {

      try {

        const response = await axios.get(
          `${backendUrl}/api/hotel/rooms/${id}`
        );

        if (response.data.hotel) {
          setRoom(response.data.hotel);
          setFormData((prev) => ({
            ...prev,
            roomName: response.data.hotel.name,
            roomId: response.data.hotel._id
          }));
        }

      } catch (error) {
        console.log(error);
      }

    };

    fetchRoomDetails();

  }, [id]);

  // const room = roomData.find((room) => {
  //   return room.id === parseInt(id)
  // })

  if (!room) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className='mx-auto max-w-7xl p-6 grid grid-cols-1 gap-8'>
      {/* Left side */}
      <div className='md:col-span-2 space-y-6'>
        <div>
          <h1 className='text-3xl font-bold'>{room.name}</h1>
          <p className=' text-xl text-lime-500 mt-1'>${room.price}</p>
        </div>
        {/* <img src='{room.image}' alt='' className='w-full rounded-lg shadow-md' /> */}
        <img src={room.image} alt={room.name} className='w-full rounded-lg shadow-md' />
        <div className='bg-gray-100 p-4 rounded-lg shadow-md'>
          <h2 className='text-xl font-semibold mb-3'>Amenities</h2>
          <div className='grid grid-cols-2 gap-4 text-gray-700'>
            <div className='flex items-center gap-2'>
              <FaWifi /> Wi-Fi
            </div>
            <div className='flex items-center gap-2'>
              <FaTv /> Cable TV
            </div>
            <div className='flex items-center gap-2'>
              <FaUtensils /> Resturant
            </div>
            <div className='flex items-center gap-2'>
              <FaConciergeBell /> Room Service
            </div>
            <div className='flex items-center gap-2'>
              <FaSwimmingPool /> Pool
            </div>
          </div>


          <div>
            <h2 className='text-lg font-semibold mb-2'>Room Description</h2>
            <p className='text-gray-600'>{room.description}</p>
            <p className='text-gray-600'>{room.description}</p>
            <p className='text-gray-600'>{room.description}</p>
            <p className='text-gray-600'>{room.description}</p>
          </div>
        </div>
      </div>
      {/* Right side */}
      <div className='bg-white p-6 mt-18 rounded-lg shadow-md'>
        <h2 className='text-2xl font-bold mb-4'>Book Your Stay</h2>
        {/* <form className='space-y-4'>
           <input type='email' name='' placeholder='Email' className='w-full border border-b-gray-300 p-3 rounded-lg' />


          <input type='text' name='' placeholder='Phone Number' className='w-full border border-b-gray-300 p-3 rounded-lg' />
          <div>
            <label htmlFor="date" className='font-bold'>Check-In</label>
            <input type='date' name='' id='' className='w-full border border-b-gray-300 p-3 rounded-lg' />
          </div>
          <div>
            <label htmlFor="" className='font-bold'>Check-Out</label>
            <input type='date' name='' id='' className='w-full border border-b-gray-300 p-3 rounded-lg' />
          </div>
          <div>
            <label htmlFor='' className='font-bold'>Number of Guests</label>
            <select name='' id='' className='w-full p-3 mb-3 border rounded-lg focus:ring focus:ring-blue-300'>
              {[...Array(3).keys().map((i) => (
                <option key={i + 1} value={i + 1}>{i + 1} Guest(s)</option>
              ))]}
            </select>
          </div>
          <button type='submit' className='w-full bg-lime-400 text-white p-3 rounded-lg hover:bg-lime-300 transition '>Book Now</button>
        </form> */}


        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg"
          />

          {/* Phone */}
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg"
          />

          {/* Check In */}
          <div>
            <label className="font-bold">Check-In</label>
            <input
              type="date"
              name="checkin"
              value={formData.checkin}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg"
            />
          </div>

          {/* Check Out */}
          <div>
            <label className="font-bold">Check-Out</label>
            <input
              type="date"
              name="checkout"
              value={formData.checkout}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg"
            />
          </div>

          {/* Guests */}
          <div>
            <label className="font-bold">Number of Guests</label>

            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-lime-400 text-white p-3 rounded-lg hover:bg-lime-300"
          >
            Book Now
          </button>

        </form>
        <ToastContainer />
      </div>
    </div>
  )
}



export default HomeDetails





