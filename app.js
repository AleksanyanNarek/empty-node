import dotenv from 'dotenv';
dotenv.config();

// import cors from 'cors';
// import cookieParser from 'cookie-parser';
import express from 'express';

export const app = express();

//body parser
app.use(express.json({limit: "50mb"}));

//cookie parser
// app.use(cookieParser());

//cors
// app.use(cors({
//     origin: process.env.ORIGIN,
//     credentials: true
// }))

//testing api
app.get('/tests', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API is working'
    })
})

app.post('/tests', (req, res) => {
    res.status(201).json({
        success: true,
        message: 'Post is working'
    })
})