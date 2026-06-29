"use client";

import { useState } from "react";

export default function AddIncomeModal({
  open,
  close,
  fetchIncome,
}) {

  const [formData, setFormData] = useState({
    client: "",
    category: "",
    method: "UPI",
    amount: "",
    status: "Paid",
    date: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("/api/income", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    fetchIncome();

    close();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center">

      <div className="bg-[#101624] p-8 rounded-3xl w-full max-w-xl">

        <h2 className="text-2xl font-bold mb-8">
          Add Income
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            name="client"
            onChange={handleChange}
            placeholder="Client"
            className="w-full p-4 rounded-xl bg-[#171d2e]"
          />

          <input
            name="category"
            onChange={handleChange}
            placeholder="Category"
            className="w-full p-4 rounded-xl bg-[#171d2e]"
          />

          <input
            name="amount"
            type="number"
            onChange={handleChange}
            placeholder="Amount"
            className="w-full p-4 rounded-xl bg-[#171d2e]"
          />

          <input
            name="date"
            type="date"
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-[#171d2e]"
          />

          <button
            className="w-full bg-indigo-500 py-3 rounded-xl"
          >
            Save Income
          </button>

        </form>

      </div>

    </div>
  );
}