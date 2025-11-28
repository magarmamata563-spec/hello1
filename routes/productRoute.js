import express from 'express'
import { createProduct, findProduct, updateProduct } from "../controllers/productController.js";
import { isLoggedIn } from '../middleware/isLoggedIn.js';
import { isAdmin } from '../middleware/isAdmin.js';


export const productRoute= express.Router()





productRoute.post('/createProduct',isLoggedIn, createProduct)
productRoute.get('/findProduct',isLoggedIn,isAdmin,findProduct)

productRoute.put('/updateproduct/:id',isLoggedIn,updateProduct)
