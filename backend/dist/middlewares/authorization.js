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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bouncerMiddleware = exports.clientMiddleware = exports.authMiddleware = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const authMiddleware = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const token = (_a = req.headers.authorization) === null || _a === void 0 ? void 0 : _a.split(' ')[1];
    if (!token) {
        res.status(401).json({ error: 'Access denied, token missing' });
        return;
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, 'JWT_SCRT');
        req.userId = decoded.userId;
        req.role = decoded.role;
        next();
    }
    catch (error) {
        res.status(401).json({ error: 'Invalid token' });
        return;
    }
});
exports.authMiddleware = authMiddleware;
const clientMiddleware = (req, res, next) => {
    if (req.role !== 'CLIENT') {
        res.status(403).json({ error: 'Access denied, only clients allowed' });
        return;
    }
    next();
};
exports.clientMiddleware = clientMiddleware;
const bouncerMiddleware = (req, res, next) => {
    if (req.role !== 'BOUNCER') {
        res.status(403).json({ error: 'Access denied, only bouncers allowed' });
        return;
    }
    next();
};
exports.bouncerMiddleware = bouncerMiddleware;
