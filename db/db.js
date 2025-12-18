import mongoose from "mongoose";

const connectdb = async() => {
   try {
    const connectionInstances = await mongoose.connect(process.env.MONGODB_URI);
    console.log("mongodb is connected");
   } catch (error) {
      console.log("mongodb connection is failed");
      process.exit(1);
   }
}

export default connectdb;