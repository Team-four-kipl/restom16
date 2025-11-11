import { Router } from 'express'
import { getOrders, getOrderById, createOrder, updateOrder, deleteOrder } from '../controllers/orderController.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

// Protected routes
router.get('/', requireAuth, getOrders)
router.get('/:id', requireAuth, getOrderById)
router.post('/', requireAuth, createOrder)
router.put('/:id', requireAuth, updateOrder)
router.delete('/:id', requireAuth, deleteOrder)

export default router
