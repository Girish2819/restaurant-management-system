import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import seedDatabase from "./utils/seedData.js";
import menuRoutes from "./routes/menuRoutes.js";

dotenv.config();

const app = express();

connectDB().then(() => seedDatabase());

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Restaurant API Running...");
});

app.use("/api/menu", menuRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
