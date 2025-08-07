import { Request, Response } from 'express';
import { PrismaClient } from "@prisma/client";
const prisma=new PrismaClient();

export const registerBouncer = async (req: Request, res: Response) => {
    const { experience, location } = req.body;
    
    // @ts-ignore
    const userId = req.userId;
    if(!experience||!location||!userId){
      res.json({msg:"Something Wrong with your inputs"})
      return
    }
    try {
        const bouncer = await prisma.bouncer.create({
            data: { userId, experience, location, available: true },
        });
        res.status(201).json({ message: 'Bouncer registered successfully', bouncer });
    } catch (error) {
        res.status(500).json({ error: 'Failed to register bouncer' });
    }
};

export const getAvailableBouncers = async (req: Request, res: Response) => {
    try {
        const bouncers = await prisma.bouncer.findMany({ where: { available: true },include:{user:{select:{name:true}}} });
        res.json(bouncers);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch available bouncers' });
    }
};

