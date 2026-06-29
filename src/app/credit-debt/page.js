"use client";

import { useEffect, useState } from "react";
import CreditDebtCards from "@/components/CreditDebtCards";
import CreditDebtTable from "@/components/CreditDebtTable";
import AddCreditDebtModal from "@/components/AddCreditDebtModal";

export default function CreditDebtPage() {

  const [records, setRecords] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  const fetchRecords = async () => {
    const res = await fetch("/api/credit-debt");
    const data = await res.json();

    if (Array.isArray(data)) {
      setRecords(data);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  return (
    <div className="min-h-screen bg-[#070c18] text-white p-8">

      <h1 className="text-3xl font-bold mb-8">
        Credits & Debt
      </h1>

      <CreditDebtCards records={records} />

      <div className="flex justify-end my-8">
        <button
          onClick={() => setOpenModal(true)}
          className="bg-indigo-500 px-5 py-3 rounded-xl"
        >
          + Add Credit / Debt
        </button>
      </div>

      <CreditDebtTable records={records} />

      <AddCreditDebtModal
        open={openModal}
        close={() => setOpenModal(false)}
        fetchRecords={fetchRecords}
      />

    </div>
  );
}