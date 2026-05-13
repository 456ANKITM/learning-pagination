import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();


// middleware
app.use(express.json());

app.use(cors());


// database
connectDB();


// routes
app.use("/api/users", userRoutes);


app.get("/", (req, res) => {
  res.send("Server Running");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});