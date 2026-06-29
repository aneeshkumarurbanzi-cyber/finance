"use client";

export default function CreditDebtTable({ records = [] }) {

  return (
    <div className="bg-[#101624] rounded-3xl overflow-hidden">

      <table className="w-full">

        <thead className="border-b border-white/5 text-gray-400">
          <tr>
            <th className="p-5 text-left">Date</th>
            <th className="text-left">Person</th>
            <th className="text-left">Type</th>
            <th className="text-left">Amount</th>
            <th className="text-left">Reason</th>
            <th className="text-left">Status</th>
          </tr>
        </thead>

        <tbody>

          {records.map((item) => (

            <tr
              key={item.id}
              className="border-b border-white/5"
            >
              <td className="p-5">{item.date}</td>

              <td>{item.person}</td>

              <td>{item.type}</td>

              <td className={
                item.type === "Credit In"
                  ? "text-green-400"
                  : "text-red-400"
              }>
                ₹{item.amount}
              </td>

              <td>{item.reason}</td>

              <td>{item.status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}