const express = require('express')
const _ = express.Router()

const createSubCategoryController = require('../../../controllers/createSubCategoryController')




_.post('/createsubcategory',createSubCategoryController)

module.exports=_