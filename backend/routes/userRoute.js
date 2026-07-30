import express from "express";
import { adminLogin } from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.get("/test", (req,res)=>{
    res.json({
        message:"User route working"
    });
});

userRouter.post("/admin", adminLogin);


export default userRouter;
