
require("dotenv").config();

const app = require("./app");
const prisma = require("./config/prisma");

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Graceful shutdown
const shutdown = async (signal) => {
  console.log(`\n${signal} received. Shutting down server...`);

  server.close(async () => {
    try {
      await prisma.$disconnect();

      console.log("Database connection closed successfully.");
      console.log("Server shut down successfully.");

      process.exit(0);
    } catch (error) {
      console.error("Error during database disconnection:", error);
      process.exit(1);
    }
  });
};

// Handle shutdown signals
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
