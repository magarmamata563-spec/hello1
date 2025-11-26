import express from 'express'
import { createProduct, findProduct, updateProduct } from "../controllers/productController.js";


export const productRoute= express.Router()





productRoute.post('/createProduct', createProduct)
productRoute.get('/findProduct',findProduct)
productRoute.post('/updateProduct',updateProduct)
