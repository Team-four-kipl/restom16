import { Router } from 'express';
import { getRestaurants, getRestaurantById, createRestaurant, updateRestaurant, deleteRestaurant } from '../controllers/restaurantController.js';
import { requireAuth } from '../middleware/auth.js';
const router = Router();
// Public routes
router.get('/', getRestaurants);
router.get('/lookup', async (req, res) => {
    const { domain, id } = req.query;
    if (domain) {
        const Restaurant = require('../models/Restaurant').default;
        const r = await Restaurant.findOne({ domain });
        if (!r)
            return res.status(404).send({ error: 'not found' });
        return res.send({ success: true, data: r });
    }
    if (id) {
        const Restaurant = require('../models/Restaurant').default;
        const r = await Restaurant.findById(id);
        if (!r)
            return res.status(404).send({ error: 'not found' });
        return res.send({ success: true, data: r });
    }
    return res.status(400).send({ error: 'domain or id required' });
});
// Protected routes
router.get('/:id', requireAuth, getRestaurantById);
router.post('/', requireAuth, createRestaurant);
router.put('/:id', requireAuth, updateRestaurant);
router.delete('/:id', requireAuth, deleteRestaurant);
export default router;
