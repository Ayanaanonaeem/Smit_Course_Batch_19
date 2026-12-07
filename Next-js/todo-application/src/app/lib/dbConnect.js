import mongoose from 'mongoose'
import React from 'react'
import dns from 'node:dns'

dns.setDefaultResultOrder('ipv4first')
dns.setServers(['8.8.8.8'])

const connectDB =async () => {
    let isConnected=false
   if(isConnected)return "Db is already connected"
   try{
    let connected= await mongoose.connect(process.env.MONGODB_URI)
    console.log("db is connected succesfully");
    
    if(connected.connection.readyState==1) isConnected=true
   }
   catch(err){
     console.log(err)
    
     
   }
}

export default connectDB