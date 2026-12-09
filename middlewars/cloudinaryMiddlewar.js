const cloudinary = require('cloudinary').v2;
const fs = require('fs')

 // Configuration
    cloudinary.config({ 
        cloud_name: 'opknjnnk', 
        api_key: '269441144228748', 
        api_secret: 'A41TtiFWbmxGXTTAY6Xnj9s5kfs' 
    });

const cloudinaryMiddlewar = async (filename)=>{

     const uploadResult = await cloudinary.uploader
       .upload(filename)
       .catch((error) => {
           console.log(error,"error");
       });
    
    fs.unlinkSync(filename)
    return uploadResult
    
}
module.exports=cloudinaryMiddlewar