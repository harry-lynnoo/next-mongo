"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

export default function CustomerPage() {
  const API_BASE = process.env.NEXT_PUBLIC_API_URL;
  const { register, handleSubmit, reset } = useForm();
  const [customers, setCustomers] = useState([]);

  async function fetchCustomers() {
    const res = await fetch(`${API_BASE}/customer`);
    const data = await res.json();
    setCustomers(data);
  }

  const createCustomer = async (data) => {
    await fetch(`${API_BASE}/customer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        memberNumber: Number(data.memberNumber),
        dateOfBirth: new Date(data.dateOfBirth),
      }),
    });
    reset();
    fetchCustomers();
  };

  const deleteById = (id) => async () => {
    if (!confirm("Are you sure?")) return;
    await fetch(`${API_BASE}/customer/${id}`, { method: "DELETE" });
    fetchCustomers();
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="flex flex-row gap-4">
      {/* Add Form */}
      <div className="flex-1 w-64">
        <form onSubmit={handleSubmit(createCustomer)}>
          <div className="grid grid-cols-2 gap-4 m-4 w-1/2">
            <div>Name:</div>
            <div>
              <input
                type="text"
                {...register("name", { required: true })}
                className="border border-black w-full"
              />
            </div>

            <div>Date of Birth:</div>
            <div>
              <input
                type="date"
                {...register("dateOfBirth", { required: true })}
                className="border border-black w-full"
              />
            </div>

            <div>Member #:</div>
            <div>
              <input
                type="number"
                {...register("memberNumber", { required: true })}
                className="border border-black w-full"
              />
            </div>

            <div>Interests:</div>
            <div>
              <input
                type="text"
                {...register("interests", { required: true })}
                className="border border-black w-full"
              />
            </div>

            <div className="col-span-2">
              <input
                type="submit"
                value="Add"
                className="bg-blue-800 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
              />
            </div>
          </div>
        </form>
      </div>

      {/* List */}
      <div className="border m-4 bg-slate-300 flex-1 w-64">
        <h1 className="text-2xl">Customers ({customers.length})</h1>
        <ul className="list-disc ml-8">
          {customers.map((c) => (
            <li key={c._id}>
              <button
                className="border border-black p-1/2"
                onClick={deleteById(c._id)}
              >
                ❌
              </button>{" "}
              <Link href={`/customer/${c._id}`} className="font-bold">
                {c.name}
              </Link>{" "}
              - #{c.memberNumber} - {c.interests}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}