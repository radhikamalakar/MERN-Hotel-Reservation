import React, { useEffect, useState } from 'react'
import { backendUrl } from '../config'
import { MdDeleteForever } from 'react-icons/md'
import axios from 'axios'


const ListHotel = ({ token }) => {

  const [list, setList] = useState([])


  // GET ALL ROOMS

  const fetchRoomList = async () => {

    try {

      const response = await axios.get(
        backendUrl + '/api/hotel/list',
        {
          headers: {
            token
          }
        }
      )


      if (response.data.success) {

        setList(response.data.hotels)

      } else {

        console.log(response.data.message)

      }

    } catch (error) {

      console.log(error)

    }

  }


  // DELETE ROOM

  const removeRoom = async (id) => {

    try {

      const response = await axios.delete(
        backendUrl + '/api/hotel/remove',
        {
          headers: {
            token
          },

          data: {
            _id: id
          }
        }
      )


      if (response.data.success) {

        console.log(response.data.message)

        // DELETE KE BAAD LIST REFRESH

        fetchRoomList()

      } else {

        console.log(response.data.message)

      }

    } catch (error) {

      console.log(error)

    }

  }


  // FETCH ROOMS WHEN PAGE LOADS

  useEffect(() => {

    fetchRoomList()

  }, [token])


  return (

    <div className='w-full'>


      {/* PAGE TITLE */}

      <h2 className='text-2xl font-semibold mb-8'>
        Hotel Rooms List
      </h2>


      {/* TABLE */}

      <div className='w-full border-t border-gray-300'>


        {/* TABLE HEADER */}

        <div className='grid grid-cols-[120px_1fr_150px_100px] items-center gap-4 py-4 border-b border-gray-300'>

          <p className='font-bold'>
            Image
          </p>

          <p className='font-bold'>
            Room Name
          </p>

          <p className='font-bold'>
            Price
          </p>

          <p className='font-bold'>
            Delete
          </p>

        </div>


        {/* ROOM LIST */}

        {
          list.map((item) => (

            <div
              key={item._id}
              className='grid grid-cols-[120px_1fr_150px_100px] items-center gap-4 py-3 border-b border-gray-300'
            >


              {/* IMAGE */}

              <div>

                <img
                  src={item.image}
                  alt={item.name}
                  className='w-12 h-12 object-cover'
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://placehold.co/150x150'
                  }}
                />

              </div>


              {/* ROOM NAME */}

              <p className='text-gray-700'>
                {item.name}
              </p>


              {/* PRICE */}

              <p className='text-gray-700'>
                {item.price}
              </p>


              {/* DELETE */}

              <div>

                <MdDeleteForever
                  onClick={() => removeRoom(item._id)}
                  className='text-red-500 text-2xl cursor-pointer hover:text-red-700'
                />

              </div>


            </div>

          ))
        }


      </div>


    </div>

  )

}


export default ListHotel



