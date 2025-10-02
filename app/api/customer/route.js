import Customer from "@/models/Customer";
import { connectDB } from "@/lib/db";

export async function GET() {
  await connectDB();
  const customers = await Customer.find().sort({ createdAt: -1 });
  return Response.json(customers);
}

export async function POST(request) {
  await connectDB();
  const body = await request.json();
  const customer = new Customer(body);
  await customer.save();
  return Response.json(customer, { status: 201 });
}