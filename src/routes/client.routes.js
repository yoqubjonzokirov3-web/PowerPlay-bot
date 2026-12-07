import { Router } from 'express';
import { telegramAuth } from '../middlewares/auth.middleware.js';
import { createOrder, getConfig, getMe, getMyOrders, getProducts } from '../controllers/cartController.js';

const router = Router();

router.get('/products', getProducts);
router.get('/config', getConfig);

router.get('/me', telegramAuth, getMe);
router.get('/orders', telegramAuth, getMyOrders);
router.post('/orders', telegramAuth, createOrder);

export default router;
