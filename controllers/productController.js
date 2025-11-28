import Product from "../models/product.js"



export const createProduct= async(req,res) =>{
    try{
        const{name,price,brand}=req.body
        const data= await Product.create({
            name:name,
            price: price, 
            brand: brand
        })
         res.status(200).json({message:"product created successfully", data})
    }
    catch(error){
       return res.status(500).json({message:"product failed to create",error:error.message})
    }
}


export const findProduct= async (req,res) =>{
    try{
        const result= await Product.find()
        res.status(200).json({
            message: "product found successfully",
            Product: result
        })
    }
    catch(error){
        console.log("error occured to find product",error.message );
        res.status(400).json({
            message: "Failed to find",
            error: error.message
        })
    }
}


export const updateProduct= async (req,res)=>{
    try{

        const productid= req.params.id
        const{name, brand,price}= req.body
        const result= await Product.findByIdAndUpdate(productid,{
         name: name,
         brand: brand,
         price: price   
        },{new:true})

        res.status(200).json({
            message:"product updated successfully",
            data: result
        })
    }
        catch(error){
        console.log("error oocured to update");
        res.status(400).json({
            message: "failed to update",
            error:error.message
        })
    }
}



// export const deleteProduct= async (req,res) =>{
//     try{
//         const result= await Product.findByIdAndDelete()
//         res.status(200).json({
//             message:"product deleted successfully",
//             Product: result
//         })
//     }
//     catch(error){
//         console.log("error oocured to delete");
//         res.status(400).json({
//             message: "failed to delete",
//             error:error.message
//         })
//     }
// }



// echo "# hello1" >> README.md
// git init
// git add .
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/magarmamata563-spec/hello1.git
// git push -u origin main