import express from 'express';
import { authMiddleware, bouncerMiddleware, clientMiddleware } from '../middlewares/authorization';
import { getAvailableBouncers, registerBouncer } from '../Controllers/bouncer';
const router = express.Router();

router.post('/register', authMiddleware, bouncerMiddleware, registerBouncer);
router.get('/available', authMiddleware,clientMiddleware, getAvailableBouncers);
export default router;
