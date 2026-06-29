"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BarChart3,
  Wallet,
  Receipt,
  CreditCard,
  Users,
  Briefcase,
  Bell,
  Layers,
  Settings,
  CircleHelp,
  Plus,
} from "lucide-react";

const menu = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    href: "/",
  },
  {
    name: "Analytics",
    icon: BarChart3,
    href: "/analytics",
  },
  {
    name: "Income",
    icon: Wallet,
    href: "/income",
  },
  {
    name: "Expenses",
    icon: Receipt,
    href: "/expense",
  },
  {
    name: "Credits",
    icon: CreditCard,
    href: "/credit-debt",
  },
  {
    name: "Clients",
    icon: Users,
    href: "/clients",
  },
  {
    name: "Works",
    icon: Briefcase,
    href: "/works",
  },
  {
    name: "Reminders",
    icon: Bell,
    href: "/reminders",
  },
  {
    name: "Categories",
    icon: Layers,
    href: "/categories",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-[#0d111d] border-r border-white/5 p-5 text-white">
      {/* Logo */}
      <div>
        <h1 className="text-3xl font-bold text-indigo-500">
          Urbanzi Finance
        </h1>

        <p className="text-gray-500 text-sm mt-1">
          Institutional Suite
        </p>
      </div>

      {/* Menu */}
      <div className="space-y-2 mt-10">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
              
              ${
                pathname === item.href
                  ? "bg-[#171d2e] text-indigo-400"
                  : "hover:bg-[#171d2e] text-gray-300"
              }`}
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>

      {/* Add Transaction */}
      <button className="mt-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 py-3 rounded-xl font-medium transition">
        <Plus size={18} />
        Add Transaction
      </button>

      {/* Bottom */}
      <div className="mt-8 space-y-2">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[#171d2e] text-gray-300"
        >
          <Settings size={18} />
          Settings
        </Link>

        <Link
          href="/support"
          className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[#171d2e] text-gray-300"
        >
          <CircleHelp size={18} />
          Support
        </Link>
      </div>
    </aside>
  );
}