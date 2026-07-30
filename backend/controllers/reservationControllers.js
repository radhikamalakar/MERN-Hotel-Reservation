import reservationModels from "../models/reservationModels.js";

   
const createReservation = async (req, res) => {
  try {
    console.log("BODY =", req.body);

    const {
      name,
      email,
      phone,
      checkin,
      checkout,
      guests,
      roomName,
      roomId,
    } = req.body;

    if (
      !name ||
      !email ||
      !phone ||
      !checkin ||
      !checkout ||
      !guests ||
      !roomName ||
      !roomId
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const newReservation = new reservationModels({
      name,
      email,
      phone,
      checkin,
      checkout,
      guests,
      roomName,
      roomId,
    });

    await newReservation.save();

    console.log("Reservation Saved Successfully");
    console.log(newReservation);

    res.status(201).json({
      success: true,
      message: "Reservation Created Successfully",
      reservation: newReservation,
    });
  } catch (error) {
    console.log("SAVE ERROR =", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const getAllReservation = async (req, res) => {
  try {

    const reservation = await reservationModels.find();

    console.log("Reservations:", reservation);

    res.json({
      success: true,
      reservation,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const deletReservation = async (req, res) => { 
    try {
    const {id} = req.params
    await reservationModels.findByIdAndDelete(id)
    res.json({message: "Reservation deleted succesfully"})

} catch (error) {
    console.log(error);
    res.json({message: "Error deleting reservation"})
}
}


export {createReservation, getAllReservation, deletReservation}