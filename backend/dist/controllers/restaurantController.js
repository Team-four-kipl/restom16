import Restaurant from '../models/Restaurant.js';
export const getRestaurants = async (req, res) => {
    try {
        const restaurants = await Restaurant.find({ isActive: true }).limit(50);
        res.json({ success: true, data: restaurants });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getRestaurantById = async (req, res) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);
        if (!restaurant)
            return res.status(404).json({ error: 'Restaurant not found' });
        res.json({ success: true, data: restaurant });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const createRestaurant = async (req, res) => {
    try {
        const restaurant = await Restaurant.create(req.body);
        res.status(201).json({ success: true, data: restaurant });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const updateRestaurant = async (req, res) => {
    try {
        const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!restaurant)
            return res.status(404).json({ error: 'Restaurant not found' });
        res.json({ success: true, data: restaurant });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const deleteRestaurant = async (req, res) => {
    try {
        const restaurant = await Restaurant.findByIdAndDelete(req.params.id);
        if (!restaurant)
            return res.status(404).json({ error: 'Restaurant not found' });
        res.json({ success: true, message: 'Restaurant deleted' });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
