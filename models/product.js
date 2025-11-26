import { Timestamp } from "mongodb";
import mongoose from "mongoose";

const Product= mongoose.model('Product',new mongoose.SchemaTypeOptions({
   name: {type: String, required: true},
   price: {type: Number, required: true},
    brand: {type: String, required: true}
    
},{
    Timestamp: true
}))

export default Product