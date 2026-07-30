import mongoose from "mongoose";
// import hotelModel from "../models/hotelModels.js"

const hotelSchema= new mongoose.Schema({
    name:{type:String, required: true},
    price: {type:Number, required: true},
    description: {type:String, required: true},
    image: {type:String, required: true},
    date: {type:Date,default:Date.now},
})

const hotelModel = mongoose.models.hotel || mongoose.model('hotel',hotelSchema);

export default hotelModel;
