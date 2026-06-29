import { Calendar, Download } from "lucide-react";

export default function Header() {
  return (
    <div className="flex items-center justify-between">
      <input
        type="text"
        placeholder="Search transactions, clients..."
        className="bg-[#121826] rounded-full px-6 py-3 w-96 outline-none"
      />

      <div className="flex items-center gap-4">
        <Calendar size={18} />

        <button className="bg-[#121826] px-4 py-2 rounded-xl">
          Filter
        </button>

        <button className="bg-indigo-500 px-5 py-2 rounded-xl">
          Export
        </button>

        <Download size={18} />
      </div>
    </div>
  );
}