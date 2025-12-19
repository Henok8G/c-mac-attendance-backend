import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import scanRoute from "./routes/scan.js";

// load env variables
dotenv.config();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/api/scan", scanRoute);

// health check
app.get("/", (req, res) => {
  res.send("C-Mac Attendance API running");
});

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
