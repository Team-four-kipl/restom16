import { Router } from 'express'
import { getUsers, getUserById, updateUser, deleteUser } from '../controllers/userController.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

// Protected routes
router.get('/', requireAuth, getUsers)
router.get('/:id', requireAuth, getUserById)
router.put('/:id', requireAuth, updateUser)
router.delete('/:id', requireAuth, deleteUser)

export default router