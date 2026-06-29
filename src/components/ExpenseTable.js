export default function ExpenseTable({ expenses }) {

  if (!Array.isArray(expenses)) return null;

  return (
    <div className="bg-[#101624] rounded-3xl overflow-hidden">

      <table className="w-full">

        <thead className="border-b border-white/5 text-gray-400">
          <tr>
            <th className="text-left p-5">Date</th>
            <th className="text-left">Description</th>
            <th className="text-left">Category</th>
            <th className="text-left">Payment</th>
            <th className="text-left">Amount</th>
          </tr>
        </thead>

        <tbody>

          {expenses.map((item) => (

            <tr key={item.id} className="border-b border-white/5">

              <td className="p-5">{item.date}</td>
              <td>{item.description}</td>
              <td>{item.category}</td>
              <td>{item.payment}</td>
              <td className="text-red-400">
                ₹{item.amount}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}