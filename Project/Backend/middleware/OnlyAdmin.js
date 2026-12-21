const OnlyAdmin = async(req,res,next) =>{
    try {
        if(req.user.role!='admin'){
            return res.status(401).json({message:"Unauthorized Acesss"})
        }  
        next()
    } catch (error) {
        res.json({message:"Error",error})
       
    }
}

module.exports = OnlyAdmin