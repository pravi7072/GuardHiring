"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const bounserRoutes_1 = __importDefault(require("./routes/bounserRoutes"));
const bookingRoutes_1 = __importDefault(require("./routes/bookingRoutes"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cors_1.default)());
app.use('/users', userRoutes_1.default);
app.use('/bouncers', bounserRoutes_1.default);
app.use('/bookings', bookingRoutes_1.default);
app.listen(3000, () => {
    console.log("Server running on port 8080");
});
