const express = require('express')
const _ = express.Router()

const createProductController = require('../../../controllers/createProductController')




_.post('/createproduct',createProductController)

module.exports=_