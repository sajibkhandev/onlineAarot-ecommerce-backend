const dns= require('dns');
dns.setServers(["8.8.8.8","1.1.1.1"]);
require('dotenv').config()
const express = require('express');
const cors = require('cors');
const  route  = require('./route');
const mongodbConfig = require('./dbConfigs/mongodbConfig');
const app = express()
const port = 3000
const path =require('path')


// DB_Connection
mongodbConfig()


// Middleware
app.use(express.json())
app.use(cors())
app.use(route)
app.use('/uploads',express.static(path.join(__dirname,"uploads")))


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
