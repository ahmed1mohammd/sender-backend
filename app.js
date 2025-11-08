import express from "express";
import cors from "cors";
import emailRoutes from "./routes/email.routes.js";
import "./config/db.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", emailRoutes);

export default app;
