const Product =require('../models/productSchema')


const createProductController=async(req,res)=>{
    let {name,descripation,image,regulerprice,saleprice,slug}=req.body
    // console.log(name,descripation,image,regulerprice,saleprice,slug);
    console.log(req.file.filename);
    

    let existingProduct= await Product.find({name:name})

    if(existingProduct.length>0){
        res.send({error:"Product Existed"})
    }else{

      let product =  new Product({
            name,
            descripation,
            image:`http://localhost:3000/uploads/${req.file.filename}`,
            regulerprice,
            saleprice,
            slug

        })
        product.save()
        res.send({success:"Product Created"})

    }
    

}
module.exports = createProductController