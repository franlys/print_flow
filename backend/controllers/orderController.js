const Order = require('../models/Order');

// Calcular precio basado en tipo de archivo
const calculatePrice = (fileType) => {
    if (fileType.includes('pdf')) return 20;
    if (fileType.includes('word') || fileType.includes('document')) return 10;
    if (fileType.includes('stl') || fileType.includes('model')) return 200;
    if (fileType.includes('image') || fileType.includes('png') || fileType.includes('jpg') || fileType.includes('jpeg')) return 15;
    return 30; // Otros
};

// Crear pedido (interno o via API)
const createOrder = async (fileData, userId) => {
    try {
        const price = calculatePrice(fileData.type);

        const order = await Order.create({
            userId: userId,
            fileId: fileData._id,
            fileName: fileData.originalName,
            fileType: fileData.type,
            price: price,
            status: 'pendiente'
        });

        return order;
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
};

// Crear pedido via endpoint (opcional, si se requiere manual)
const createOrderEndpoint = async (req, res) => {
    // Implementación si fuera necesario llamarlo directamente con ID de archivo
    res.status(501).json({ message: 'Not implemented directly, use upload' });
};

// Obtener pedidos activos del usuario (Mi Cola)
const getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            userId: req.user.id,
            status: { $in: ['pendiente', 'en_proceso'] }
        }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener pedidos' });
    }
};

// Obtener historial del usuario
const getUserHistory = async (req, res) => {
    try {
        const orders = await Order.find({
            userId: req.user.id,
            status: { $in: ['completado', 'cancelado'] }
        }).sort({ updatedAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener historial' });
    }
};

// Admin: Obtener todos los pedidos
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find({})
            .populate('userId', 'nombre correo') // Asumiendo User tiene nombre/correo (schema check needed)
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener todos los pedidos' });
    }
};

// Admin: Actualizar estado
const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id);

        if (order) {
            order.status = status;
            const updatedOrder = await order.save();
            res.json(updatedOrder);
        } else {
            res.status(404).json({ message: 'Pedido no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar pedido' });
    }
};

module.exports = {
    createOrder,
    getUserOrders,
    getUserHistory,
    getAllOrders,
    updateOrderStatus
};
