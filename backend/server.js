import express from "express";
import cors from "cors";
import 'dotenv/config'
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import hotelRouter from "./routes/hotelRoute.js"
import reservationRoute from "./routes/reservationRoute.js"
import userRouter from "./routes/userRoute.js";

const app = express();

const port = process.env.PORT || 4000;

connectDB()
connectCloudinary()                    

app.use(express.static("public"));
app.use(cors()); 
app.use(express.json());

app.use('/api/hotel', hotelRouter)
app.use('/api/reservations', reservationRoute)
app.use('/api/user',userRouter)

app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});

// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: "Route not found"
//   });
// });

app.get("/favicon.ico", (req, res) => {
  res.status(204).end();
});
