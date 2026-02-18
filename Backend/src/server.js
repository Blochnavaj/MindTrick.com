import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv'
import connectDB from './Config/db.js'
import router from './routes/authRoutes.js';
import AdminRouter from './routes/adminRoutes.js';
import logoRouter from './routes/LogoRoutes.js';

dotenv.config();

const app = express(); 

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//connectDB
connectDB(); 

app.use("/api/" , router);
app.use('/api/admin' , AdminRouter);
app.use('/api/site', logoRouter);

const PORT = process.env.PORT || 4500;

app.listen(PORT,() => {
     console.log(`Server running on port ${PORT}`);
})