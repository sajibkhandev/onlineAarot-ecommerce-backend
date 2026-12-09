const Product =require('../models/productSchema')
const cloudinaryMiddlewar = require('../middlewars/cloudinaryMiddlewar')



const createProductController=async(req,res)=>{
    let {name,descripation,image,regulerprice,saleprice,slug}=req.body
    // console.log(name,descripation,image,regulerprice,saleprice,slug);
    // console.log(req.files);

     let imageUrl = await Promise.all(
      req.files.map(async (file) => {
        let result = await cloudinaryMiddlewar(file.path);
        return result.secure_url;
      })
    );
    console.log(imageUrl);
    
    

    let existingProduct= await Product.find({name:name})

    if(existingProduct.length>0){
        res.send({error:"Product Existed"})
    }else{

      let product =  new Product({
            name,
            descripation,
            image:imageUrl,
            regulerprice,
            saleprice,
            slug

        })
        product.save()
        res.send({success:"Product Created"})

    }
    

}
module.exports = createProductController