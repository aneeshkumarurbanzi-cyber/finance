import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import CashFlowChart from "@/components/CashFlowChart";
import ExpenseChart from "@/components/ExpenseChart";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-[#090d18] text-white">
      <Sidebar />

      <main className="flex-1 p-6">
        <Header />

        <div className="grid gap-5 mt-8 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="TOTAL INCOME"
            value="₹57,000"
            sub="+12% vs last month"
            color="text-green-400"
          />

          <StatCard
            title="TOTAL EXPENSES"
            value="₹53,520"
            sub="+8% vs last month"
            color="text-red-400"
          />

          <StatCard
            title="NET BALANCE"
            value="₹4,000"
            sub="Available liquidity"
            color="text-indigo-400"
          />

          <StatCard
            title="ACTIVE CREDITS"
            value="₹7,000"
            sub="3 Active"
            color="text-red-500"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mt-8">
          <div className="lg:col-span-2">
            <CashFlowChart />
          </div>

          <ExpenseChart />
        </div>
      </main>
    </div>
  );
}