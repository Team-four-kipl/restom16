import Payment from '../models/Payment.js';
export const getPayments = async (req, res) => {
    try {
        const { orderId, restaurantId, status } = req.query;
        const filter = {};
        if (orderId)
            filter.orderId = orderId;
        if (restaurantId)
            filter.restaurantId = restaurantId;
        if (status)
            filter.status = status;
        const payments = await Payment.find(filter).populate('orderId').populate('restaurantId').limit(200);
        res.json({ success: true, data: payments });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getPaymentById = async (req, res) => {
    try {
        const payment = await Payment.findById(req.params.id).populate('orderId').populate('restaurantId');
        if (!payment)
            return res.status(404).json({ error: 'Payment not found' });
        res.json({ success: true, data: payment });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const createPayment = async (req, res) => {
    try {
        const payment = await Payment.create(req.body);
        res.status(201).json({ success: true, data: payment });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const updatePayment = async (req, res) => {
    try {
        const payment = await Payment.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('orderId').populate('restaurantId');
        if (!payment)
            return res.status(404).json({ error: 'Payment not found' });
        res.json({ success: true, data: payment });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const deletePayment = async (req, res) => {
    try {
        const payment = await Payment.findByIdAndDelete(req.params.id);
        if (!payment)
            return res.status(404).json({ error: 'Payment not found' });
        res.json({ success: true, message: 'Payment deleted' });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
