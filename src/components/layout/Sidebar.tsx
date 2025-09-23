"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Home,
  Users,
  Briefcase,
  CheckSquare,
  BarChart3,
  Settings,
  Info,
  Handshake,
  AlignHorizontalDistributeCenter,
  BanknoteArrowUp,
  BanknoteArrowDown,
  SendHorizonal,
  GalleryHorizontalEnd,
} from "lucide-react";
import { Link } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", icon: Home, dropdown: [], path: "/dashboard" },
  {
    name: "Open New Account",
    icon: Briefcase,
    dropdown: [],
    path: "/open-account",
  },
  { name: "Account List", icon: Users, dropdown: [], path: "/account-list" },
  {
    name: "Trading Contest",
    icon: AlignHorizontalDistributeCenter,
    dropdown: [],
    path: "/trading-contest",
  },
  { name: "Deposit", icon: BanknoteArrowUp, dropdown: [], path: "/deposit" },
  {
    name: "Withdrawal",
    icon: BanknoteArrowDown,
    dropdown: [],
    path: "/withdrawal",
  },
  { name: "Transfer", icon: SendHorizonal, dropdown: [], path: "/transfer" },
  {
    name: "Transaction History",
    icon: GalleryHorizontalEnd,
    dropdown: [],
    path: "/transfer-history",
  },
  {
    name: "Partners Zone",
    icon: CheckSquare,
    dropdown: [
      { label: "Create New Partner Account", path: "/partner/create" },
      { label: "Partner Dashboard", path: "/partner/dashboard" },
      { label: "IB Commission", path: "/partner/commission" },
      { label: "IB Withdrawal", path: "/partner/withdrawal" },
    ],
  },
  {
    name: "Copy Trading",
    icon: BarChart3,
    dropdown: [
      { label: "Copy Request", path: "/copy/request" },
      { label: "Rating", path: "/copy/rating" },
      { label: "Master", path: "/copy/master" },
      { label: "Copier", path: "/copy/copier" },
      { label: "Terms & Conditions", path: "/copy/terms" },
    ],
  },
  {
    name: "Trading Platforms",
    icon: Settings,
    dropdown: [],
    path: "/platforms",
  },
  { name: "Refer a Friend", icon: Handshake, dropdown: [], path: "/refer" },
  {
    name: "Customer Support",
    icon: Info,
    dropdown: [{ label: "My Inquiry", path: "/support" }],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? "4rem" : "16rem" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="hidden bg-white md:flex flex-col border-r border-gray-200 shadow-sm"
    >
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 bg-white border-b border-gray-200">
        {!collapsed && (
          <span className="text-xl font-bold text-gray-800">Client CRM</span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600 hover:text-gray-800"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 bg-white overflow-y-auto">
        {menuItems.map(({ name, icon: Icon, dropdown, path }) => (
          <div key={name} className="flex flex-col">
            {dropdown.length === 0 ? (
              <Link
                to={path || "#"}
                className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <Icon size={18} className="flex-shrink-0" />
                {!collapsed && <span className="truncate">{name}</span>}
              </Link>
            ) : (
              <>
                <button
                  onClick={() => toggleDropdown(name)}
                  className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon size={18} className="flex-shrink-0" />
                    {!collapsed && <span className="truncate">{name}</span>}
                  </div>
                  {!collapsed && (
                    <motion.div
                      animate={{ rotate: openDropdown === name ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown size={16} />
                    </motion.div>
                  )}
                </button>

                {/* Dropdown */}
                <AnimatePresence>
                  {openDropdown === name && !collapsed && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col ml-6 mt-1 space-y-1 overflow-hidden"
                    >
                      {dropdown.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg px-3 py-2 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 border-l-2 border-gray-200 hover:border-blue-300"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="text-xs text-gray-500 text-center">
            © 2025 Client CRM
          </div>
        </div>
      )}
    </motion.aside>
  );
}
