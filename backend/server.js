import express from 'express';
import dotenv from "dotenv"
import product from "./routes/productRoutes.js"
import { connectMongoDatabase } from './config/db.js';

dotenv.config({path:'config/config.env'})
const app = express();
const port = process.env.PORT || 4000


//routes
app.use("/api/v1/product",product)


connectMongoDatabase()
app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})

export default app;