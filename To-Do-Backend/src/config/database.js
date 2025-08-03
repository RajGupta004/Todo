const mongoose= require("mongoose");

const connectDB=async()=>{
    await mongoose.connect("mongodb+srv://raj798604:x4LJ9ppYSVBY0mHp@namastenode.iwudkl4.mongodb.net/ToDo");
};

module.exports=connectDB;