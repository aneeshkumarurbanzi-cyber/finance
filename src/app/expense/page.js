"use client";

import { useEffect, useState } from "react";
import ExpenseCards from "@/components/ExpenseCards";
import ExpenseTable from "@/components/ExpenseTable";
import AddExpenseModal from "@/components/AddExpenseModal";

export default function ExpensePage() {

  const [expenses, setExpenses] = useState([]);
  const [openModal, setOpenModal] = useState(false);

 const fetchExpenses = async () => {
  try {
    const res = await fetch("/api/expense");
    const data = await res.json();

    console.log("Expense API:", data);

    if (Array.isArray(data)) {
      setExpenses(data);
    }
  } catch (error) {
    console.log(error);
  }
};

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div className="min-h-screen bg-[#070c18] text-white p-8">

      <ExpenseCards expenses={expenses} />

      <div className="flex justify-end my-8">
        <button
          onClick={() => setOpenModal(true)}
          className="bg-indigo-500 px-5 py-3 rounded-xl"
        >
          + Add Expense
        </button>
      </div>

      <ExpenseTable expenses={expenses} />

      <AddExpenseModal
        open={openModal}
        close={() => setOpenModal(false)}
        fetchExpenses={fetchExpenses}
      />

    </div>
  );
}