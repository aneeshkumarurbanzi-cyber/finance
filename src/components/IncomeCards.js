"use client";

export default function IncomeCards({ incomes = [] }) {

  const totalIncome = incomes.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const pendingIncome = incomes
    .filter(
      (item) => item.status?.toLowerCase() === "pending"
    )
    .reduce(
      (sum, item) => sum + Number(item.amount),
      0
    );

  const avgTransaction =
    incomes.length > 0
      ? totalIncome / incomes.length
      : 0;

  return (
    <div className="grid lg:grid-cols-3 gap-6">

      {/* Total Income */}
      <div className="bg-[#101624] p-6 rounded-3xl border border-white/5">
        <p className="text-gray-400">
          TOTAL INCOME
        </p>

        <h2 className="text-4xl font-bold mt-3 text-green-400">
          ₹{totalIncome.toLocaleString()}
        </h2>
      </div>

      {/* Pending Invoices */}
      <div className="bg-[#101624] p-6 rounded-3xl border border-white/5">
        <p className="text-gray-400">
          PENDING INVOICES
        </p>

        <h2 className="text-4xl font-bold mt-3 text-yellow-400">
          ₹{pendingIncome.toLocaleString()}
        </h2>
      </div>

      {/* Average Transaction */}
      <div className="bg-[#101624] p-6 rounded-3xl border border-white/5">
        <p className="text-gray-400">
          AVG TRANSACTION
        </p>

        <h2 className="text-4xl font-bold mt-3 text-indigo-400">
          ₹{Math.round(avgTransaction).toLocaleString()}
        </h2>
      </div>

    </div>
  );
}