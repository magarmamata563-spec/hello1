import express from 'express'
import{login, register} from '../controllers/authController.js'


const router=express.Router()

router.post('/register',register)

router.post('/login',login)


router.get('/test',
    (req,res,next)=>{
        const isLoggedIn = false
        if (!isLoggedIn){
            return res.send("Unauthorized need login")
        }
        next();

    },

    (req,res)=>{
        res.send("hello from test")
    }


)


export default router