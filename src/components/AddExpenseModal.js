"use client";

import { useState } from "react";

export default function AddExpenseModal({
  open,
  close,
  fetchExpenses,
}) {
  const [formData, setFormData] = useState({
    description: "",
    category: "",
    payment: "UPI",
    amount: "",
    date: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("/api/expense", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    fetchExpenses();

    setFormData({
      description: "",
      category: "",
      payment: "UPI",
      amount: "",
      date: "",
    });

    close();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">

      <div className="bg-[#101624] p-8 rounded-3xl w-full max-w-xl relative">

        <button
          onClick={close}
          className="absolute right-6 top-4 text-2xl"
        >
          ×
        </button>

        <h2 className="text-2xl font-bold mb-8">
          Add Expense
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            placeholder="Description"
            value={formData.description}
            onChange={(e)=>
              setFormData({
                ...formData,
                description:e.target.value
              })
            }
            className="w-full bg-[#171d2e] p-4 rounded-xl"
          />

          <input
            placeholder="Category"
            value={formData.category}
            onChange={(e)=>
              setFormData({
                ...formData,
                category:e.target.value
              })
            }
            className="w-full bg-[#171d2e] p-4 rounded-xl"
          />

          <select
            value={formData.payment}
            onChange={(e)=>
              setFormData({
                ...formData,
                payment:e.target.value
              })
            }
            className="w-full bg-[#171d2e] p-4 rounded-xl"
          >
            <option>UPI</option>
            <option>Cash</option>
            <option>Card</option>
            <option>Bank Transfer</option>
          </select>

          <input
            type="number"
            placeholder="Amount"
            value={formData.amount}
            onChange={(e)=>
              setFormData({
                ...formData,
                amount:e.target.value
              })
            }
            className="w-full bg-[#171d2e] p-4 rounded-xl"
          />

          <input
            type="date"
            value={formData.date}
            onChange={(e)=>
              setFormData({
                ...formData,
                date:e.target.value
              })
            }
            className="w-full bg-[#171d2e] p-4 rounded-xl"
          />

          <button
            className="w-full bg-indigo-500 py-4 rounded-xl"
          >
            Save Expense
          </button>

        </form>

      </div>

    </div>
  );
}