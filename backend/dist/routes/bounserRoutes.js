"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authorization_1 = require("../middlewares/authorization");
const bouncer_1 = require("../Controllers/bouncer");
const router = express_1.default.Router();
router.post('/register', authorization_1.authMiddleware, authorization_1.bouncerMiddleware, bouncer_1.registerBouncer);
router.get('/available', authorization_1.authMiddleware, authorization_1.clientMiddleware, bouncer_1.getAvailableBouncers);
exports.default = router;
