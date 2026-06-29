"use client";

import { useState, useEffect } from "react";
import IncomeCards from "@/components/IncomeCards";
import IncomeChart from "@/components/IncomeChart";
import IncomeTable from "@/components/IncomeTable";
import AddIncomeModal from "@/components/AddIncomeModal";
import { Plus } from "lucide-react";

export default function IncomePage() {
  const [openModal, setOpenModal] = useState(false);
  const [incomes, setIncomes] = useState([]);

  // Fetch income from API
  const fetchIncome = async () => {
    try {
      const res = await fetch("/api/income");
      const data = await res.json();

      if (Array.isArray(data)) {
        setIncomes(data);
      } else {
        console.error("API Error:", data);
        setIncomes([]);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      setIncomes([]);
    }
  };

  useEffect(() => {
    fetchIncome();
  }, []);

  return (
    <div className="min-h-screen bg-[#070c18] text-white p-8">

      {/* Heading */}
      <h1 className="text-3xl font-bold text-indigo-400 mb-8">
        Income
      </h1>

    <IncomeCards incomes={incomes} />

<div className="mt-8">
  <IncomeChart />
</div>

<div className="flex justify-end mt-8">
  <button
    onClick={() => setOpenModal(true)}
    className="bg-indigo-500 hover:bg-indigo-600 px-5 py-3 rounded-xl flex items-center gap-2"
  >
    <Plus size={18} />
    Add Income
  </button>
</div>

<div className="mt-8">
  <IncomeTable incomes={incomes} />
</div>

      {/* Modal */}
      <AddIncomeModal
        open={openModal}
        close={() => setOpenModal(false)}
        fetchIncome={fetchIncome}
      />
    </div>
  );
}