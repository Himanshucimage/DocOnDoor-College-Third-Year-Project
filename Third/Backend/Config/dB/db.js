const mongoose = require('mongoose')
const app = require("express")()
const http =require('http').Server(app)
const mongoUrl = process.env.MONGO_URL;


// const mongoUrl ='mongodb://127.0.0.1:27017/DocOnDoor'

mongoose.connect(mongoUrl, { 
   
   
})

const db = mongoose.connection;

db.on('connected',()=>{
    console.log("connected to mongodb ")
})