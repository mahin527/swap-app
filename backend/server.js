import express from "express";
import "dotenv/config";
import cors from "cors";
import { connectDB } from "./src/config/db.js";

const app = express();
const PORT = 8012;

// middlewares
app.use(cors());
app.use(express.json());

// database configuration
connectDB();

// auth routes
app.get("/", (_req, res) => {
  res.send("api is working");
});

app.listen(PORT, () => {
  console.log(`server is running at port: ${PORT}`);
});
