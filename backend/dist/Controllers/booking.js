"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBookingStatus = exports.getBouncerBookings = exports.getClientBookings = exports.createBooking = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const createBooking = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { bouncerId, startTime, endTime } = req.body;
    // @ts-ignore
    const clientId = req.userId;
    if (!bouncerId || !startTime || !endTime || !clientId) {
        res.json({ msg: "Something wrong with your inputs" });
        return;
    }
    console.log("control after  if");
    try {
        console.log("control before  creation");
        const booking = yield prisma.booking.create({
            data: { clientId, bouncerId, startTime, endTime, status: 'PENDING' },
        });
        console.log("control after  creation");
        res.status(201).json({ message: 'Booking request sent', booking });
    }
    catch (error) {
        console.log("control in  catch");
        res.status(500).json({ error: 'Failed to create booking' });
    }
});
exports.createBooking = createBooking;
const getClientBookings = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // @ts-ignore
    const clientId = req.userId;
    try {
        const bookings = yield prisma.booking.findMany({ where: { clientId } });
        res.json(bookings);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch client bookings' });
    }
});
exports.getClientBookings = getClientBookings;
const getBouncerBookings = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // @ts-ignore
    const userId = req.userId;
    try {
        const bouncer = yield prisma.bouncer.findUnique({
            where: { userId },
            select: { id: true }
        });
        if (!bouncer) {
            res.status(404).json({ error: 'Bouncer profile not found' });
            return;
        }
        const bookings = yield prisma.booking.findMany({
            where: { bouncerId: bouncer.id }
        });
        res.json(bookings);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch bouncer bookings' });
    }
});
exports.getBouncerBookings = getBouncerBookings;
const updateBookingStatus = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { bookingId, status } = req.body;
    try {
        const booking = yield prisma.booking.update({
            where: { id: bookingId },
            data: { status },
        });
        res.json({ message: 'Booking status updated', booking });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update booking status' });
    }
});
exports.updateBookingStatus = updateBookingStatus;
