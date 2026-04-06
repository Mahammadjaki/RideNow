import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import userRouter from "./routers/userRouter.js"
import vehicleRouter from "./routers/vehicleRouter.js"

const app = express();

dotenv.config();
app.use(cors());
app.use(bodyParser.json());

const port = process.env.PORT || 2000;
const url = process.env.MONGODB_URL || `mongodb://localhost:27017/RideNow`;

mongoose.connect(url)
    .then(() => {
        console.log(`MongoDB connected`)
        app.listen(port, () => {
            console.log(`server is running on port ${port}`);
        })
    })
    .catch((err) => console.log(err));

app.use('/use/api',userRouter);
app.use('/',vehicleRouter)
