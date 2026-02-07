const Menu = require("./menu.model");

const menuItems = [
  {
    name: "Margherita Pizza",
    description: "Classic cheese pizza with tomato sauce",
    price: 299,
    image: "pizza.jpg",
  },
  {
    name: "Veg Burger",
    description: "Crispy veg patty with fresh lettuce",
    price: 149,
    image: "burger.jpg",
  },
  {
    name: "Pasta Alfredo",
    description: "Creamy white sauce pasta",
    price: 249,
    image: "pasta.jpg",
  },
];

const seedMenu = async () => {
  const count = await Menu.countDocuments();
  if (count === 0) {
    await Menu.insertMany(menuItems);
    console.log("✅ Menu seeded");
  }
};

module.exports = seedMenu;
