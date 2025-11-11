import Menu from '../models/Menu.js';
import MenuItem from '../models/MenuItem.js';
export const getMenus = async (req, res) => {
    try {
        const { restaurantId } = req.query;
        const filter = {};
        if (restaurantId)
            filter.restaurantId = restaurantId;
        const menus = await Menu.find(filter).limit(200);
        res.json({ success: true, data: menus });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getMenuById = async (req, res) => {
    try {
        const menu = await Menu.findById(req.params.id);
        if (!menu)
            return res.status(404).json({ error: 'Menu not found' });
        res.json({ success: true, data: menu });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const createMenu = async (req, res) => {
    try {
        const menu = await Menu.create(req.body);
        res.status(201).json({ success: true, data: menu });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const updateMenu = async (req, res) => {
    try {
        const menu = await Menu.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!menu)
            return res.status(404).json({ error: 'Menu not found' });
        res.json({ success: true, data: menu });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const deleteMenu = async (req, res) => {
    try {
        const menu = await Menu.findByIdAndDelete(req.params.id);
        if (!menu)
            return res.status(404).json({ error: 'Menu not found' });
        res.json({ success: true, message: 'Menu deleted' });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getMenuItems = async (req, res) => {
    try {
        const { restaurantId, menuId, category } = req.query;
        const filter = {};
        if (restaurantId)
            filter.restaurantId = restaurantId;
        if (menuId)
            filter.menuId = menuId;
        if (category)
            filter.category = category;
        const items = await MenuItem.find(filter).limit(200);
        res.json({ success: true, data: items });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getMenuItemById = async (req, res) => {
    try {
        const item = await MenuItem.findById(req.params.id);
        if (!item)
            return res.status(404).json({ error: 'Menu item not found' });
        res.json({ success: true, data: item });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const createMenuItem = async (req, res) => {
    try {
        const item = await MenuItem.create(req.body);
        res.status(201).json({ success: true, data: item });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const updateMenuItem = async (req, res) => {
    try {
        const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!item)
            return res.status(404).json({ error: 'Menu item not found' });
        res.json({ success: true, data: item });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const deleteMenuItem = async (req, res) => {
    try {
        const item = await MenuItem.findByIdAndDelete(req.params.id);
        if (!item)
            return res.status(404).json({ error: 'Menu item not found' });
        res.json({ success: true, message: 'Menu item deleted' });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
