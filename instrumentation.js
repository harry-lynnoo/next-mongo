import { connectDB } from "@/lib/db";

export async function register() {
  console.log("API Endpoint:", process.env.NEXT_PUBLIC_API_URL);
  console.log("Connecting to database...");
  await connectDB();   // ✅ use named function
}