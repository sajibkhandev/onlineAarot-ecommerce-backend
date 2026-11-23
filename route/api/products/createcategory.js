const express = require('express')
const _ = express.Router()

const createCategoryController = require('../../../controllers/createCategoryController')




_.post('/createsubcategory',createCategoryController)

module.exports=_