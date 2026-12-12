require("dotenv").config();
const dns = require("dns");
const express = require("express");
const mongoose = require("mongoose");

// Use public DNS servers so MongoDB Atlas SRV lookups work on Windows when Node defaults to 127.0.0.1
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const PORT = process.env.PORT || 8080;
const uri = process.env.MONGODB_URL;

const app = express();

app.listen(PORT, () => {
  console.log("app started ");
  console.log("App started on port " + PORT);
  mongoose
    .connect(uri)
    .then(() => console.log("DB connected!"))
    .catch((err) => console.log("DB connection error:", err));
});
