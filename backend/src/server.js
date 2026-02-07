const dotenv = require("dotenv");
dotenv.config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;
const seedMenu = require('./modules/menu/menu.seed');
connectDB().then(seedMenu);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
