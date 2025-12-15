import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";

// Express uygulaması oluştur
const app = express();

// Middleware'ler
app.use(cors());
app.use(express.json());

// Route'ları bağla
app.use("/", userRoutes);

export default app;
