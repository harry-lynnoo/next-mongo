"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams, useRouter } from "next/navigation";

export default function EditCustomer() {
  const API_BASE = process.env.NEXT_PUBLIC_API_URL;
  const { id } = useParams();
  const router = useRouter();
  const { register, handleSubmit, reset } = useForm();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCustomer() {
      const res = await fetch(`${API_BASE}/customer/${id}`);
      const data = await res.json();
      reset({
        name: data.name,
        dateOfBirth: data.dateOfBirth
          ? new Date(data.dateOfBirth).toISOString().split("T")[0]
          : "",
        memberNumber: data.memberNumber,
        interests: data.interests,
      });
      setLoading(false);
    }
    fetchCustomer();
  }, [id, reset]);

  const updateCustomer = async (data) => {
    await fetch(`${API_BASE}/customer/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        memberNumber: Number(data.memberNumber),
        dateOfBirth: new Date(data.dateOfBirth),
      }),
    });
    router.push(`/customer/${id}`);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="m-4">
      <h1 className="text-2xl">Edit Customer</h1>
      <form onSubmit={handleSubmit(updateCustomer)} className="grid grid-cols-2 gap-4 w-1/2">
        <div>Name:</div>
        <div>
          <input {...register("name", { required: true })} className="border border-black w-full" />
        </div>

        <div>Date of Birth:</div>
        <div>
          <input type="date" {...register("dateOfBirth", { required: true })} className="border border-black w-full" />
        </div>

        <div>Member #:</div>
        <div>
          <input type="number" {...register("memberNumber", { required: true })} className="border border-black w-full" />
        </div>

        <div>Interests:</div>
        <div>
          <input {...register("interests", { required: true })} className="border border-black w-full" />
        </div>

        <div className="col-span-2">
          <input type="submit" value="Save" className="bg-blue-800 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full" />
        </div>
      </form>
    </div>
  );
}