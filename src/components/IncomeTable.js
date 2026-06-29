export default function IncomeTable({ incomes }) {
  return (
    <div className="bg-[#101624] rounded-3xl mt-8 overflow-hidden">

      <table className="w-full">

        <thead className="border-b border-white/10 text-gray-400">

          <tr>
            <th className="text-left p-5">Date</th>
            <th className="text-left">Client</th>
            <th className="text-left">Category</th>
            <th className="text-left">Method</th>
            <th className="text-left">Amount</th>
            <th className="text-left">Status</th>
          </tr>

        </thead>

        <tbody>

          {incomes.map((item) => (
            <tr key={item.id} className="border-b border-white/5">

              <td className="p-5">{item.date}</td>

              <td>{item.client}</td>

              <td>{item.category}</td>

              <td>{item.method}</td>

              <td>₹{item.amount}</td>

              <td>{item.status}</td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}