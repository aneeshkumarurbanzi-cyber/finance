"use client";

import { useState } from "react";

export default function AddCreditDebtModal({
  open,
  close,
  fetchRecords,
}) {

  const [formData, setFormData] = useState({
    person: "",
    type: "Credit In",
    amount: "",
    reason: "",
    status: "Active",
    date: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("/api/credit-debt", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    fetchRecords();
    close();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center">

      <div className="bg-[#101624] w-full max-w-xl p-8 rounded-3xl">

        <h2 className="text-2xl font-bold mb-6">
          Add Credit / Debt
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            placeholder="Person Name"
            className="w-full bg-[#171d2e] p-4 rounded-xl"
            onChange={(e) =>
              setFormData({
                ...formData,
                person: e.target.value,
              })
            }
          />

          <select
            className="w-full bg-[#171d2e] p-4 rounded-xl"
            onChange={(e) =>
              setFormData({
                ...formData,
                type: e.target.value,
              })
            }
          >
            <option>Credit In</option>
            <option>Debt Out</option>
          </select>

          <input
            type="number"
            placeholder="Amount"
            className="w-full bg-[#171d2e] p-4 rounded-xl"
            onChange={(e) =>
              setFormData({
                ...formData,
                amount: e.target.value,
              })
            }
          />

          <input
            placeholder="Reason"
            className="w-full bg-[#171d2e] p-4 rounded-xl"
            onChange={(e) =>
              setFormData({
                ...formData,
                reason: e.target.value,
              })
            }
          />

          <input
            type="date"
            className="w-full bg-[#171d2e] p-4 rounded-xl"
            onChange={(e) =>
              setFormData({
                ...formData,
                date: e.target.value,
              })
            }
          />

          <button
            type="submit"
            className="w-full bg-indigo-500 py-3 rounded-xl"
          >
            Save
          </button>

        </form>

      </div>

    </div>
  );
}