import express from "express";
import connectdb, { sum } from "./config/db.js";


import authRoute from './routes/uthRoute.js'
import { productRoute } from "./routes/productRoute.js";
import User from "./models/user.js";
import { configDotenv } from "dotenv";
import cookieParser from "cookie-parser";



const app=express()
app.use(express.json())

configDotenv()

app.use(cookieParser())

 connectdb();
sum() ;



app.use('/auth',authRoute)



app.use('/product', productRoute)

// app.post('/home',(req,res)=>{
//     console.log("the home is running");
//      const email=req.body.email
//      const password=req.body.password
//      const fullname=req.body.fullname

    // User.create({
    //  email:email,
    //  phone:"9834678391",   
    //  fullname:fullname,
    //  password: password
    // })
    // const result=User.find()
    // res.statusMessage(200).json({
    //     message:"User found successfully"
    // })
     

    //  app.get('/',(req,res)=>{
    //     res.find("hello i am robo");
    // })




    //  if(password != 'password'){
    //     return res.json({
    //      message:"this is home page"   
    //     })
    //  }

    app.post('/createUser', async(req,res)=>{

    try {
      const {email,password , fullname} =   req.body

       const result = await User.create({
            fullname : fullname,
            email :  email,
            password : password
        })

        res.status(200).json({
            message : "User created successfully",
            data : result
        })

    } catch (error) {
        console.log("error ocured",error.message);
        res.status(400).json({
            message : "error occured to create user",
            error : error.message
        })
    }
})
app.get('/getAllUser',async(req,res)=>{
    try {
      const result = await  User.find()
          res.status(200).json({
            message : "User Found successfully",
            data : result
        })

    } catch (error) {
         console.log("error ocured",error.message);
        res.status(400).json({
            message : "error occured to Get all  user",
            error : error.message
        }) 
    }
})

// app.delete('/getAllUser',async(req,res)=>{
//     try {
//       const result = await  User.findByIdAndDelete()
//           res.status(200).json({
//             message : "User deleted successfully",
//             data : result
//         })

//     } catch (error) {
//          console.log("error ocured",error.message);
//         res.status(400).json({
//             message : "error occured while deleting",
//             error : error.message
//         }) 
//     }
// })



// app.put('/user/:id',async(req,res)=>{
//     try {
//         const id= req.params.id
//         const { email,fullname, phone} =req.body
//       const result = await   User.findByIdAndUpdate(id,{
//         fullname: fullname,
//         email: email,
//         phone: phone
//       },{new:true})

//           res.status(200).json({
//             message : "User updated successfully",
//             data : result
//         })

//     } catch (error) {
//          console.log("error ocured",error.message);
//         res.status(400).json({
//             message : "error occured while updating",
//             error : error.message
//         }) 
//     }
// })



    


    // res.json({
    //     message: "User created successfully",
    //     people:{
    //         name:"mamata",
    //         address:"dkt"
    //     }

    // })



    app.get('/',(req,res)=>{
        res.send("hello i am robo");
    })

     



app.listen(3700,()=>{
    console.log("server is running....");
})