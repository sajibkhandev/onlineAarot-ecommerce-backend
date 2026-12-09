const express = require('express')
const _ = express.Router()
const createProductController = require('../../../controllers/createProductController')


const crypto = require('crypto');
const multer = require('multer');



const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads');
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(5, function (err, raw) {
      if (err) return cb(err);
      cb(null, raw.toString('hex') + '-' + file.originalname  );
    //   console.log(raw.toString('hex'));
    //   console.log(file.originalname);
      
    });
  },
});

const upload = multer({ storage: storage });




_.post('/createproduct',upload.array('image',12),createProductController)

module.exports=_