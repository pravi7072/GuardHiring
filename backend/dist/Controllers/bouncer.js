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
exports.getAvailableBouncers = exports.registerBouncer = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const registerBouncer = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { experience, location } = req.body;
    // @ts-ignore
    const userId = req.userId;
    if (!experience || !location || !userId) {
        res.json({ msg: "Something Wrong with your inputs" });
        return;
    }
    try {
        const bouncer = yield prisma.bouncer.create({
            data: { userId, experience, location, available: true },
        });
        res.status(201).json({ message: 'Bouncer registered successfully', bouncer });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to register bouncer' });
    }
});
exports.registerBouncer = registerBouncer;
const getAvailableBouncers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const bouncers = yield prisma.bouncer.findMany({ where: { available: true }, include: { user: { select: { name: true } } } });
        res.json(bouncers);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch available bouncers' });
    }
});
exports.getAvailableBouncers = getAvailableBouncers;
