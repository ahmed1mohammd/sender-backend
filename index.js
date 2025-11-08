import express from "express";
import cors from "cors";
import emailRoutes from "./src/routes//email.routes.js";
import connectDB from "./src/config/db.js"
import chalk from "chalk";

const app = express();


app.use(cors());
app.use(express.json());
connectDB()

app.use("/api/email", emailRoutes);

const PORT = process.env.PORT || 5000;

// Entry point: Start the Express server
app.listen(PORT, () => console.log(chalk.bold.greenBright(`🚀 Server running on port ${PORT}`)));
