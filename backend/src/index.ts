import express from 'express';
import cors from "cors";
import userRoutes from './routes/userRoutes'
import bouncerRoutes from './routes/bounserRoutes';
import bookingRoutes from './routes/bookingRoutes';
const app=express();
app.use(express.json());
app.use(cors());

app.use('/users', userRoutes);
app.use('/bouncers', bouncerRoutes);
app.use('/bookings', bookingRoutes);

app.listen(3000,()=>{
    console.log("Server running on port 8080")
})