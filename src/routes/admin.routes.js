import { Router } from 'express';
import { adminAuth } from '../middlewares/auth.middleware.js';
import * as admin from '../controllers/adminController.js';

const router = Router();

router.post('/login', admin.login);

router.use(adminAuth);

router.get('/me', admin.me);
router.get('/stats', admin.stats);

router.get('/orders', admin.listOrders);
router.patch('/orders/:id/agree', admin.agreeOrder);
router.patch('/orders/:id/status', admin.updateOrderStatus);
router.get('/orders/:id/receipt', admin.getOrderReceipt);
router.post('/orders/:id/reject-receipt', admin.rejectOrderReceipt);
router.delete('/orders/:id', admin.deleteOrder);

router.get('/products', admin.listProducts);
router.post('/products', admin.createProduct);
router.put('/products/:id', admin.updateProduct);
router.delete('/products/:id', admin.deleteProduct);

router.get('/settings/payment', admin.getPaymentSettings);
router.put('/settings/payment', admin.updatePaymentSettings);

export default router;
