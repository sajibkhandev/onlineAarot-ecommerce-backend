const SubCategorySchema =require('../models/subCategorySchema')

const createSubCategoryController=async(req,res)=>{
    let { subcategoryname,categoryid,subcategoryowerid }=req.body

   let subcategory= new SubCategorySchema({
        subcategoryname,categoryid,subcategoryowerid

    })
    subcategory.save()
    res.send({success:"sub category created"})
    

   
    

}

module.exports = createSubCategoryController

