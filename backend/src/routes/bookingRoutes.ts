import express from 'express';
import { authMiddleware, bouncerMiddleware, clientMiddleware } from '../middlewares/authorization';
import { createBooking, getBouncerBookings, getClientBookings, updateBookingStatus } from '../Controllers/booking';

const router = express.Router();

router.post('/create', authMiddleware, clientMiddleware, createBooking);
router.get('/client', authMiddleware, clientMiddleware, getClientBookings);

router.get('/bouncer', authMiddleware, bouncerMiddleware, getBouncerBookings);
router.patch('/status', authMiddleware, bouncerMiddleware, updateBookingStatus);

export default router;
