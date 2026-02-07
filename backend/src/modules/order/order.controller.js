const Order = require("./order.model");

// Create Order
exports.createOrder = async (req, res, next) => {
  try {
    const { items, deliveryDetails } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Order items required" });
    }

    const order = await Order.create({
      userId: req.user._id,
      items,
      deliveryDetails,
      status: "Placed",
    });

    // Simulate order status updates
    setTimeout(async () => {
      await Order.findByIdAndUpdate(order._id, {
        status: "Preparing",
      });
    }, 5000);

    setTimeout(async () => {
      await Order.findByIdAndUpdate(order._id, {
        status: "Out for Delivery",
      });
    }, 10000);

    setTimeout(async () => {
      await Order.findByIdAndUpdate(order._id, {
        status: "Delivered",
      });
    }, 15000);

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

// Get single order
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
};

// Get all orders for logged-in user
exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};
