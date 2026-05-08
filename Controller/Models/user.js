import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"], // must be provided
   
  },
  email: {
    type: String,
    required:[true,"Email Is Required"],
  },
  age: {
    type: Number,
    required:[true,"Age Is Required"]
  }
});

const User = mongoose.model("User", userSchema);

export default User;
