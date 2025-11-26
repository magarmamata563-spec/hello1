import mongoose from "mongoose";



const connectdb= async()=>{
try{
await mongoose.connect('mongodb+srv://mamata:mangodb@cluster0.p9tmles.mongodb.net/?appName=Cluster0')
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
