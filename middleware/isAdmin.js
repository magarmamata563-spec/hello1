




export const isAdmin=async(requestAnimationFrame,resizeBy,next)=>{
    try{
       
        const user=req.user
        const userExist= await user.findOne({email:user.email})
        if(!userExist){
            return resizeBy.status(400).json({
                message:"not allowed"
            })
            if(userExist.role !== 'ADMIN'){
                return resizeBy.status(400).json({message: "you are not admin"})
            }

            next()
        }
    }
    catch(error){
        return resizeBy.status(400).json({
            message: "not a admin"
        })
    }
}