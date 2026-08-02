import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { backendUrl } from '../config'

const Reservation = () => {

  const [reservation, setReservations] = useState([])

  const fetchReservation = async () => {

    try {

      const response = await axios.get(
        backendUrl + "/api/reservations/get"
      );

      if (response.data.success) {
        setReservations(response.data.reservation);
      }

    } catch (error) {
      console.log(error);
    }

  };

  const deleteReservation = async (id) => {

    try {

      const response = await axios.delete(
        backendUrl + "/api/reservations/delete/" + id
      );

      alert(response.data.message);

      fetchReservation();

    } catch (error) {
      console.log(error);
    }

  };

  useEffect(() => {
    fetchReservation();
  }, []);


  return (

    <div className='min-h-screen'>

      {/* PAGE TITLE */}

      <h2 className='text-3xl font-bold text-gray-700 text-center mb-6'>
        Room Reservation
      </h2>


      {/* TABLE CONTAINER */}

      <div className='overflow-x-auto'>

        <table className='w-full Shadow-lg rounded-xl'>

          {/* TABLE HEADER */}

          <thead>

            <tr className='bg-fuchsia-600 text-left text-white'>

              <th className='p-3 '>
                Room Name
              </th>

              <th className='p-3'>
                Name
              </th>

              <th className='p-3'>
                Email
              </th>

              <th className='p-3'>
                Phone
              </th>

              <th className='p-3'>
                Guests
              </th>

              <th className='p-3'>
                Check-in
              </th>

              <th className='p-3'>
                Check-out
              </th>

              <th className='p-3'>
                Delete
              </th>

            </tr>

          </thead>


          {/* TABLE BODY */}

          <tbody>

            {
              reservation.length === 0 ? (

                <tr>

                  <td
                    colSpan={8}
                    className='text-center p-8'
                  >
                    No Reservation Available
                  </td>

                </tr>

              ) : (

                reservation.map((res, index) => (

                  <tr
                    key={res._id}
                    className='border-b hover:bg-gray-200'
                  >

                    <td className='p-3'>
                      {res.roomName}
                    </td>

                    <td className='p-3'>
                      {res.name}
                    </td>

                    <td className='p-3'>
                      {res.email}
                    </td>

                    <td className='p-3'>
                      {res.phone}
                    </td>

                    <td className='p-3'>
                      {res.guests}
                    </td>

                    <td className='p-3'>
                      {res.checkin}
                    </td>

                    <td className='p-3'>
                      {res.checkout}
                    </td>

                    <td className='p-3'>

                      <button
                        onClick={() => deleteReservation(res._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700"
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

              )
            }

          </tbody>

        </table>

      </div>

    </div>

  )

}

export default Reservation