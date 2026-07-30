import React, { useState } from 'react'
import default_img from "../assets/UPLOAD.png"
import axios from 'axios'
import { backendUrl } from '../config'

const AddHotel = ({ token }) => {
  const [image, setImage] = useState(null)
  const [name, setName] = useState("")
  const [description, setDescripition] = useState("")
  const [price, setPrice] = useState("")

  const roomSubmission = async (e) => {
    e.preventDefault()

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      if (image) {
        formData.append("image", image);
      }
      const response = await axios.post(`${backendUrl}/api/hotel/add`, formData, { headers: { token, }, })
      if (response.data.success) {
        console.log(response.data.message);
        setName("");
        setDescripition("");
        setPrice("");
        setImage(null);
      }
      else {
        console.log(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };


  return (
    <div>
      <form onSubmit={roomSubmission} className='flex flex-col items-start gap-1'>
        <div>
          <p>Upload Image</p>
          <div>
            <label htmlFor='image'>
              <img src={!image ? default_img : URL.createObjectURL(image)} alt='' className='w-32 cursur-pointer' />
              {/* <input type='file' id='image' onChange={(e) => setImage(e.target.files[0])} hidden /> */}
              <input
                type='file'
                id='image'
                accept='image/*'
                onChange={(e) => {
                  const file = e.target.files[0]

                  if (!file) return

                  if (file.size > 10 * 1024 * 1024) {
                    alert('Please select an image smaller than 10 MB')
                    return
                  }

                  setImage(file)
                }}
                hidden
              />
            </label>
          </div>
        </div>

        <div className='w-full'>
          <p className='mb-2 text-[22px]'>Room Name</p>
          <input type='text' placeholder='Enter room name' value={name} onChange={(e) => setName(e.target.value)} className='w-full max-w-125 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-gray-500' />
        </div>

        <div className='w-full'>
          <p className='mb-2 text-[22px]'>Room Description</p>
          <input type='text' placeholder='Enter room description' value={description} onChange={(e) => setDescripition(e.target.value)} className='w-full max-w-125 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-gray-500' />
        </div>

        <div className='w-full'>
          <p className='mb-2 text-[22px]'>Price</p>
          <input type='number' placeholder='40' value={price} onChange={(e) => setPrice(e.target.value)} className='w-full max-w-125 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-gray-500' />
        </div>

        <button type="submit" className='mt-6 px-20 py-3  bg-fuchsia-600 rounded'>
          Add Room
        </button>

      </form>
    </div>
  )
}

export default AddHotel
