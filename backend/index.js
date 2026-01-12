require("./initDb");
require("dotenv").config();
const express = require("express");
const cors = require("cors");

// import routes
const profileRoutes = require("./routes/profile");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// health check (DO NOT REMOVE)
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// routes
app.use("/", profileRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
