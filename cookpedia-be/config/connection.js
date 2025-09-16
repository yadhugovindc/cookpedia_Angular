const mongoose=require('mongoose');

const connectionString=process.env.DATABASE;

  mongoose.connect(connectionString)
  .then(()=>console.log('mongodb connected cookpedia successfully connected'))
  .catch((err)=>console.log("connection failed",err));