import mongoose from "mongoose";
import chalk from "chalk";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect("mongodb+srv://ezog1520:Jm1TXET77vgyyuBx@cluster0.1uc8rps.mongodb.net/Email-sender");
    console.log(chalk.bold.green(`✅ MongoDB Connected: ${conn.connection.host}`));
  } catch (err) {
    console.log(chalk.red(`❌ DB Connection Error: ${err.message}`));
    process.exit(1);
  }
};

export default connectDB;
