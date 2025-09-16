require('dotenv').config()
const express=require('express');
const cookpediaServer=express();
const cors=require('cors');
require('./config/connection')
const router=require('./routes/router')

cookpediaServer.use(cors())
cookpediaServer.use(express.json())
cookpediaServer.use(router)

const PORT=3000;

cookpediaServer.listen(PORT,()=>{
  console.log(`cookpedia sever running on ${PORT}`);
  
});

cookpediaServer.get('/',(req,res)=>{
 res.send(`<h1>hello</h1>`)
})