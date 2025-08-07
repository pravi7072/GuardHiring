import { Request, Response } from 'express';
import { PrismaClient } from "@prisma/client";
const prisma=new PrismaClient();

export const createBooking = async (req: Request, res: Response) => {
    const { bouncerId, startTime, endTime } = req.body;
    // @ts-ignore
    const clientId = req.userId;
    if(!bouncerId||!startTime||!endTime||!clientId){
      res.json({msg:"Something wrong with your inputs"})
      return
    }
    console.log("control after  if")
    try {
        console.log("control before  creation")
        const booking = await prisma.booking.create({
            data: { clientId, bouncerId, startTime, endTime, status: 'PENDING' },
        });
        console.log("control after  creation")
        res.status(201).json({ message: 'Booking request sent', booking });
    } catch (error) {
      console.log("control in  catch")
        res.status(500).json({ error: 'Failed to create booking' });
    }
};

export const getClientBookings = async (req: Request, res: Response) => {
    // @ts-ignore
    const clientId = req.userId;
    try {
        const bookings = await prisma.booking.findMany({ where: { clientId } });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch client bookings' });
    }
};

export const getBouncerBookings = async (req: Request, res: Response) => {
  // @ts-ignore
  const userId = req.userId;
  try {
      const bouncer = await prisma.bouncer.findUnique({
          where: { userId },
          select: { id: true }
      });

      if (!bouncer) {
          res.status(404).json({ error: 'Bouncer profile not found' });
          return
      }

      const bookings = await prisma.booking.findMany({
          where: { bouncerId: bouncer.id }
      });

      res.json(bookings);
  } catch (error) {
      res.status(500).json({ error: 'Failed to fetch bouncer bookings' });
  }
};


export const updateBookingStatus = async (req: Request, res: Response) => {
    const { bookingId, status } = req.body;
    try {
        const booking = await prisma.booking.update({
            where: { id: bookingId },
            data: { status },
        });
        res.json({ message: 'Booking status updated', booking });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update booking status' });
    }
};
