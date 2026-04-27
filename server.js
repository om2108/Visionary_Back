import express from 'express'
import cors from 'cors'
import 'dotenv/config' 
import imageRouter from './routes/imageRoutes.js'


import connectDB from './config/mongodb.js'
import userRouter from './routes/userRoutes.js';

const Port = process.env.PORT || 4000;
const app = express()

app.use(express.json())
app.use(cors())
await connectDB()
app.use('/api/user', userRouter)
app.use('/api/image', imageRouter)

app.get('/', (req, res)=> res.send('Api is running'));

app.listen(Port, ()=> console.log(`Server is running on port ${Port}`))
