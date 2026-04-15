import mongoose  from "mongoose";

const connectDB = async (mongoDB_connection_string) => {
    try{
        await mongoose.connect(mongoDB_connection_string);
        console.log("MongoDB Connected");
    }
    catch(err){
        console.error("error: ", err.message);
        process.exit(1);
    }
}

export default connectDB;