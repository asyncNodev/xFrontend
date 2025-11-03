import { prisma } from "./prisma";

export async function checkDatabaseConnection() {
  try {
    // Try a simple query that doesn't require any tables
    await prisma.$queryRaw`SELECT 1`;
    return { ok: true, message: "Database connection successful" };
  } catch (error: any) {
    console.error("Database connection error:", error);
    return {
      ok: false,
      message:
        process.env.NODE_ENV === "development"
          ? `Database connection failed: ${error.message}`
          : "Database connection failed. Please try again later.",
    };
  }
}
