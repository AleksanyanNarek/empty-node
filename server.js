import dotenv from 'dotenv';
dotenv.config();

import { app } from './app.js';

app.listen(process.env.PORT, () => {
    console.log(`Server is connected with port ${process.env.PORT}`);
    // connectDB();
});