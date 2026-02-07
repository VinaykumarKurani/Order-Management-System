const Menu = require('./menu.model');

// GET all menu items
exports.getMenu = async (req, res, next) => {
  try {
    const menu = await Menu.find({ isAvailable: true }).sort({ createdAt: -1 });

    res.status(200).json(menu);
  } catch (error) {
    console.error("MENU ERROR:", error);
    next(error);
  }
};
