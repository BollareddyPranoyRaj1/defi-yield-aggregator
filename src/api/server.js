require("dotenv").config();

const express = require("express");

const { connectRedis } = require("../services/redisClient");

const yieldsRoutes = require("./routes/yields");
const statusRoutes = require("./routes/status");

const app = express();

async function startServer() {

  await connectRedis();   // ✅ connect redis before API starts

  app.use("/api/yields", yieldsRoutes);
  app.use("/api/chains", statusRoutes);

  app.listen(process.env.API_PORT, () => {
    console.log(`Server running on port ${process.env.API_PORT}`);
  });

}

startServer();