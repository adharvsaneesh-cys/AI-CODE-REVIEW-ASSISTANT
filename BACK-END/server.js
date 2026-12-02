const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const app = require("./Src/app");
const connectDatabase = require("./Src/config/db");

const PORT = Number(process.env.PORT) || 8001;
const HOST = process.env.HOST || "0.0.0.0";

const startServer = () => {
  console.log("Starting backend...");

  app.listen(PORT, HOST, () => {
    console.log(`Node API running at http://${HOST}:${PORT}`);
    console.log(`Health check: http://${HOST}:${PORT}/health`);
  });

  connectDatabase();
};

startServer();
