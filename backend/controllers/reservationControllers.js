import reservationModels from "../models/reservationModels.js";
import transporter from "../config/nodemailer.js";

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

    console.log("EMAIL_USER =", process.env.EMAIL_USER);
    console.log("EMAIL_PASS =", process.env.EMAIL_PASS);
    console.log("Sending email to =", email);

   try {
    
   await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Hotel Reservation Confirmation",
      html: `
    <div style="font-family: Arial, sans-serif; padding:20px;">
      <h2 style="color:#16a34a;">🎉 Reservation Confirmed</h2>

      <p>Hello <b>${name}</b>,</p>

      <p>Your hotel reservation has been confirmed successfully.</p>

      <table style="border-collapse: collapse;">
        <tr>
          <td><b>Room</b></td>
          <td>: ${roomName}</td>
        </tr>
        <tr>
          <td><b>Guests</b></td>
          <td>: ${guests}</td>
        </tr>
        <tr>
          <td><b>Check-In</b></td>
          <td>: ${checkin}</td>
        </tr>
        <tr>
          <td><b>Check-Out</b></td>
          <td>: ${checkout}</td>
        </tr>
      </table>

      <br>

      <p>Thank you for choosing our hotel. We look forward to welcoming you!</p>

      <h3>Hotel Reservation Team</h3>
    </div>
  `,
    });
    console.log("Email Sent Successfully");
 } catch (error) {
 console.log("Email Error:", err.message);
}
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
    const { id } = req.params
    await reservationModels.findByIdAndDelete(id)
    res.json({
      success: true,
      message: "Reservation deleted successfully"
    })

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error deleting reservation"
    })
  }
}


export { createReservation, getAllReservation, deletReservation }