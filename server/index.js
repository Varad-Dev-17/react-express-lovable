import dotenv from "dotenv";
dotenv.config({ path: "./server/.env" });

import express from "express";
import "./config/db.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

const port = process.env.PORT;

// middleware
app.use(express.json());
app.use("/api/users", userRoutes);

// route
app.get("/", (req, res) => {
  res.send("Server Running");
});

// server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
