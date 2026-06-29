"use client";

export default function CreditDebtCards({ records = [] }) {

  const totalDebt = records
    .filter(item => item.type === "Debt Out")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalCredit = records
    .filter(item => item.type === "Credit In")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  return (
    <div className="grid lg:grid-cols-2 gap-6">

      <div className="bg-[#101624] rounded-3xl p-8">
        <p className="text-gray-400">
          Total Credit
        </p>

        <h1 className="text-green-400 text-5xl font-bold mt-3">
          ₹{totalCredit}
        </h1>
      </div>

      <div className="bg-[#101624] rounded-3xl p-8">
        <p className="text-gray-400">
          Total Debt
        </p>

        <h1 className="text-red-400 text-5xl font-bold mt-3">
          ₹{totalDebt}
        </h1>
      </div>

    </div>
  );
}