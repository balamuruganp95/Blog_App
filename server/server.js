const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const recordRoutes = require("./routes/recordRoutes");

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("MERN CRUD API is running");
});

app.use("/api/records", recordRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
