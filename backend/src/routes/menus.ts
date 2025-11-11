import { Router } from 'express'
import { getMenus, getMenuById, createMenu, updateMenu, deleteMenu, getMenuItems, getMenuItemById, createMenuItem, updateMenuItem, deleteMenuItem } from '../controllers/menuController.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

// Public routes
router.get('/items', getMenuItems)

// Protected routes
router.get('/', requireAuth, getMenus)
router.get('/:id', requireAuth, getMenuById)
router.post('/', requireAuth, createMenu)
router.put('/:id', requireAuth, updateMenu)
router.delete('/:id', requireAuth, deleteMenu)

router.get('/items/:id', requireAuth, getMenuItemById)
router.post('/items', requireAuth, createMenuItem)
router.put('/items/:id', requireAuth, updateMenuItem)
router.delete('/items/:id', requireAuth, deleteMenuItem)

export default router
