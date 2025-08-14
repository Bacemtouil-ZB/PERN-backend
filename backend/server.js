import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import { sql } from "./config/db.js";

import productsRoutes from "./routes/productsRoutes.js";
dotenv.config();

const app = express();
app.use(helmet()); // securite middlware
app.use(morgan("dev")); //It helps developers monitor incoming requests, see details like method, URL, status code, and response time
app.use(express.json()); // to change data from string to object
app.use(cors()); // authorized backend server and frontend server to conecte

app.use("/api/products", productsRoutes);

const PORT = process.env.PORT;
async function initdb() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL, 
        image VARCHAR(255) NOT NULL, 
        price DECIMAL(10,2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    console.log("database initiliazed successfully !");
  } catch (error) {
    console.error("db connect error : ", error);
  }
}

initdb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
});
