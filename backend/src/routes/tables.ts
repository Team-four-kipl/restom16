import { Router } from 'express'
import { getTables, getTableById, createTable, updateTable, deleteTable } from '../controllers/tableController.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

// Protected routes
router.get('/', requireAuth, getTables)
router.get('/:id', requireAuth, getTableById)
router.post('/', requireAuth, createTable)
router.put('/:id', requireAuth, updateTable)
router.delete('/:id', requireAuth, deleteTable)

export default router