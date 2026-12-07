
require("dotenv").config();

async function testDatabaseConnection() {
  const { PrismaPg } = require("@prisma/adapter-pg");
  const { PrismaClient } = await import("./src/generated/prisma/client.ts");

  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
  });

  const prisma = new PrismaClient({ adapter });

  try {
    await prisma.$connect();

    console.log("Successfully connected to PostgreSQL!");
    console.log("Database: home_rental_platform");
  } catch (error) {
    console.error("Database connection failed:");
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

testDatabaseConnection();
