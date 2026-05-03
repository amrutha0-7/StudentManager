console.log("VVVS")

import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import mongoose from 'mongoose'
import router from './routes/studentRoute.js'

dotenv.config()
const app=express()
const port = process.env.PORT || 7711

mongoose.connect(process.env.MONGO_URL).then(()=> console.log("MongoDB connected")).catch((err)=>{console.log(err)})


app.use(cors({
    origin:'http://localhost:5173'
}))
app.use(express.json())
app.use('/students',router)
app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`)
})