import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

declare module 'express' {
  interface Request {
    userId?: string;
    role?: string;
  }
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    res.status(401).json({ error: 'Access denied, token missing' });
    return
  }

  try {
    const decoded = jwt.verify(token, 'JWT_SCRT') as { userId: string; role: string };
    req.userId = decoded.userId;
    req.role = decoded.role;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
    return
  }
};

export const clientMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (req.role !== 'CLIENT') {
    res.status(403).json({ error: 'Access denied, only clients allowed' });
    return
  }
  next();
};

export const bouncerMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (req.role !== 'BOUNCER') {
    res.status(403).json({ error: 'Access denied, only bouncers allowed' });
    return
  }
  next();
};
