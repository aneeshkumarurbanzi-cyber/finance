"use client";

export default function ExpenseCards({ expenses = [] }) {
  const totalExpenses = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const salaryPayout = expenses
    .filter((item) =>
      item.category?.toLowerCase().includes("salary")
    )
    .reduce(
      (sum, item) => sum + Number(item.amount),
      0
    );

  const operations = expenses
    .filter((item) =>
      item.category?.toLowerCase().includes("office")
    )
    .reduce(
      (sum, item) => sum + Number(item.amount),
      0
    );

  const outsourcing = expenses
    .filter((item) =>
      item.category?.toLowerCase().includes("out")
    )
    .reduce(
      (sum, item) => sum + Number(item.amount),
      0
    );

  return (
    <div className="grid lg:grid-cols-4 gap-6">
      {/* Total Expenses */}
      <div className="bg-[#101624] rounded-3xl p-6 border border-white/5">
        <p className="text-gray-400 text-sm">
          TOTAL EXPENSES
        </p>
        <h2 className="text-4xl text-red-400 font-bold mt-4">
          ₹{totalExpenses.toLocaleString()}
        </h2>
      </div>

      {/* Salary */}
      <div className="bg-[#101624] rounded-3xl p-6 border border-white/5">
        <p className="text-gray-400 text-sm">
          SALARY PAYOUT
        </p>
        <h2 className="text-4xl font-bold mt-4">
          ₹{salaryPayout.toLocaleString()}
        </h2>
      </div>

      {/* Operations */}
      <div className="bg-[#101624] rounded-3xl p-6 border border-white/5">
        <p className="text-gray-400 text-sm">
          OPERATIONS
        </p>
        <h2 className="text-4xl font-bold mt-4">
          ₹{operations.toLocaleString()}
        </h2>
      </div>

      {/* Outsourcing */}
      <div className="bg-[#101624] rounded-3xl p-6 border border-white/5">
        <p className="text-gray-400 text-sm">
          OUTSOURCING
        </p>
        <h2 className="text-4xl font-bold mt-4">
          ₹{outsourcing.toLocaleString()}
        </h2>
      </div>
    </div>
  );
}