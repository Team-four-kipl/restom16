import User from '../models/User.js';
export const getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-passwordHash').limit(200);
        res.json({ success: true, data: users });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-passwordHash');
        if (!user)
            return res.status(404).json({ error: 'User not found' });
        res.json({ success: true, data: user });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const updateUser = async (req, res) => {
    try {
        const { passwordHash, ...updateData } = req.body;
        const user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true }).select('-passwordHash');
        if (!user)
            return res.status(404).json({ error: 'User not found' });
        res.json({ success: true, data: user });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user)
            return res.status(404).json({ error: 'User not found' });
        res.json({ success: true, message: 'User deleted' });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
