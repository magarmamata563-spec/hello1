import mongoose from "mongoose";



const connectdb= async()=>{
try{
await mongoose.connect(process.env.MONGO_URL)
console.log("DATABASE connected successfully");
}
catch(error){
    console.log("database connected failed",error);
}


}
const sum=()=>{
    console.log("hello sum");
}
export {sum};

export default connectdb;
