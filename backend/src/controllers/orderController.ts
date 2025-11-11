import Order from '../models/Order.js'

export const getOrders = async (req: any, res: any) => {
  try {
    const { restaurantId, status } = req.query
    const filter: any = {}
    if (restaurantId) filter.restaurantId = restaurantId
    if (status) filter.status = status
    const orders = await Order.find(filter).populate('restaurantId').populate('tableId').populate('items.menuItemId').limit(200)
    res.json({ success: true, data: orders })
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
}

export const getOrderById = async (req: any, res: any) => {
  try {
    const order = await Order.findById(req.params.id).populate('restaurantId').populate('tableId').populate('items.menuItemId')
    if (!order) return res.status(404).json({ error: 'Order not found' })
    res.json({ success: true, data: order })
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
}

export const createOrder = async (req: any, res: any) => {
  try {
    const payload = req.body
    if (!payload.restaurantId || !payload.items || !Array.isArray(payload.items)) {
      return res.status(400).json({ error: 'invalid payload' })
    }
    const order = await Order.create(payload)
    res.status(201).json({ success: true, data: order })
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
}

export const updateOrder = async (req: any, res: any) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('restaurantId').populate('tableId').populate('items.menuItemId')
    if (!order) return res.status(404).json({ error: 'Order not found' })
    res.json({ success: true, data: order })
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
}

export const deleteOrder = async (req: any, res: any) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id)
    if (!order) return res.status(404).json({ error: 'Order not found' })
    res.json({ success: true, message: 'Order deleted' })
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
}