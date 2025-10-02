"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function CustomerDetail() {
  const API_BASE = process.env.NEXT_PUBLIC_API_URL;
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    async function fetchCustomer() {
      const res = await fetch(`${API_BASE}/customer/${id}`);
      const data = await res.json();
      setCustomer(data);
    }
    fetchCustomer();
  }, [id]);

  if (!customer) return <p>Loading...</p>;

  return (
    <div className="m-4">
      <h1 className="text-2xl font-bold">{customer.name}</h1>
      <p><b>Date of Birth:</b> {new Date(customer.dateOfBirth).toLocaleDateString()}</p>
      <p><b>Member Number:</b> {customer.memberNumber}</p>
      <p><b>Interests:</b> {customer.interests}</p>

      <div className="mt-4">
        <Link href={`/customer/${id}/edit`} className="bg-blue-600 text-white px-4 py-2 rounded">
          Edit
        </Link>{" "}
        <Link href="/customer" className="ml-2 underline">
          Back
        </Link>
      </div>
    </div>
  );
}