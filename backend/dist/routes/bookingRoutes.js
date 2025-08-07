"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authorization_1 = require("../middlewares/authorization");
const booking_1 = require("../Controllers/booking");
const router = express_1.default.Router();
router.post('/create', authorization_1.authMiddleware, authorization_1.clientMiddleware, booking_1.createBooking);
router.get('/client', authorization_1.authMiddleware, authorization_1.clientMiddleware, booking_1.getClientBookings);
router.get('/bouncer', authorization_1.authMiddleware, authorization_1.bouncerMiddleware, booking_1.getBouncerBookings);
router.patch('/status', authorization_1.authMiddleware, authorization_1.bouncerMiddleware, booking_1.updateBookingStatus);
exports.default = router;
