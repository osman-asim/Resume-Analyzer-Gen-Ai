export const errorHandler = (err, req, res, next) => {
   try{
     console.log(err)
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        message: err.message || "Internal Server Error",
        success: false
    })
   }catch(error){
    console.log(error.message)
return res.status(500).json({
    message:"Internal Server Error",
    success:false
})

   }
   
}
