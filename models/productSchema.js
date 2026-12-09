const mongoose = require('mongoose')
const { Schema } = mongoose

const productSchema = new Schema({
    name:{
        type:String,
        required:true,
        unique:true

    },
    descripation:{
        type:String
    },
    image:{
        type:[String],
        // required:true,
    },
    regulerprice:{
        type:Number,
    },
    saleprice:{
        type:Number,
        required:true,
    },
    slug:{
        type:String,
        required:true,
    }

})

module.exports = mongoose.model("Product",productSchema)