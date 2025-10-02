import Customer from "@/models/Customer";
import { connectDB } from "@/lib/db";
import mongoose from "mongoose";

function invalid(id) {
  return !mongoose.Types.ObjectId.isValid(id);
}

export async function GET(req, { params }) {
  await connectDB();
  const { id } = params;
  if (invalid(id)) return Response.json({ error: "Invalid ID" }, { status: 400 });
  const c = await Customer.findById(id);
  if (!c) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(c);
}

export async function PUT(req, { params }) {
  await connectDB();
  const { id } = params;
  if (invalid(id)) return Response.json({ error: "Invalid ID" }, { status: 400 });
  const body = await req.json();
  const updated = await Customer.findByIdAndUpdate(id, body, { new: true });
  if (!updated) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(updated);
}

export async function DELETE(req, { params }) {
  await connectDB();
  const { id } = params;
  if (invalid(id)) return Response.json({ error: "Invalid ID" }, { status: 400 });
  const deleted = await Customer.findByIdAndDelete(id);
  if (!deleted) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json({ ok: true });
}