import express from "express";
import dotenv from "dotenv";
import sql from "./config/db.js";
import rateLimiterMiddleware from "./middleware/rateLimiter.js";
import transactionsRoute from "./routes/transactionsRoute.js";
import healthRoute from "./routes/healthRoute.js";
import { startKeepAliveCron } from "./services/cronService.js";
import cors from "cors";


dotenv.config();
const PORT = process.env.PORT;

const app = express();

app.use(express.json());
app.use(cors());
//app.use(rateLimiterMiddleware);
app.use((req, res, next) => {
  console.log(
    `Hey we hit a request , and the. method is ${req.method} and the url is ${req.url}`,
  );
  next();
});

async function initDB() {
  try {
    await sql`CREATE TABLE IF NOT EXISTS transactions (
      id SERIAL PRIMARY KEY,
      user_id VARCHAR(255) NOT NULL,
      title VARCHAR(255) NOT NULL,
      amount DECIMAL(10, 2) NOT NULL,
      category VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP      
    )`;
    console.log("Database initialized successfully");
  } catch (error) {
    console.error("Error connecting to the database:", error);
    process.exit(1); // status code 1 indicates an error , status code 0 indicates success
  }
}

app.use("/api/transactions", transactionsRoute);
app.use("/api/health", healthRoute);

initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is up and running on port ${PORT}`);

    // Start the keep-alive cron job
    startKeepAliveCron();
  });
});
