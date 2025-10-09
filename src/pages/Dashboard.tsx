"use client";

import KpiCardsSection from "../components/widgets/KpiCardsSection";
import TransactionsTable from "../components/widgets/TransactionsTable";
import AccountsTable from "../components/widgets/AccountsTable";
import Welcome from "../components/widgets/Welcome";
import GlobalProgress from "../components/widgets/GlobalProgress";
import TodayPerformanceCards from "../components/widgets/TodayPerformanceCards";
import ForexCryptoChart from "../components/widgets/ForexCryptoChart";
import AccountActivityChart from "../components/widgets/AccountActivityChart";

// Transactions data
const providedTransactions = [
  {
    id: "68b6c2271483fd7f4564bc20",
    type: "deposit",
    amount: 200,
    status: "Approved",
    date: "2025-09-02T10:08:39.520Z",
    processedDate: "2025-09-02T10:10:32.942Z",
    account: "250901271",
    paymentMethod: "Bank Transfer",
  },
  {
    id: "689dae749bed4ba2d69ba14f",
    type: "deposit",
    amount: 100,
    status: "Approved",
    date: "2025-08-14T09:37:56.455Z",
    processedDate: "2025-08-14T09:38:58.443Z",
    account: "250612125",
    paymentMethod: "E-Wallet",
  },
  {
    id: "684a87fc927bba36ce4efe09",
    type: "deposit",
    amount: 200,
    status: "Approved",
    date: "2025-06-12T07:55:40.289Z",
    processedDate: "2025-09-01T10:02:07.814Z",
    account: "250612125",
    paymentMethod: "Bank Transfer",
  },
  {
    id: "684a7e90927bba36ce4eda5d",
    type: "deposit",
    amount: 100,
    status: "Approved",
    date: "2025-06-12T07:15:28.792Z",
    processedDate: "2025-06-12T07:16:27.848Z",
    account: "250612125",
    paymentMethod: "E-Wallet",
  },
];

// Accounts data
const providedAccounts = [
  {
    id: "68b5661b1483fd7f45337ec3",
    mt5Account: "250901271",
    name: "Test Users",
    balance: "400.00",
    equity: "400.00",
    leverage: "1:100",
    accountType: "BASIC",
    status: true,

    createdAt: "2025-09-01T09:23:39.485Z",
    time: "03:02:20 PM",
    email: "testuser1@example.com",
  },
  {
    id: "689dae2f9bed4ba2d69b97d9",
    mt5Account: "250814891",
    name: "Test Users",
    balance: "0.00",
    equity: "0.00",
    leverage: "1:200",
    accountType: "BASIC",
    status: true,
    createdAt: "2025-08-14T09:36:47.771Z",
    time: "01:04:20",
    email: "testuser2@example.com",
  },
  {
    id: "68665fe3630c3c5af62fb7fc",
    mt5Account: "250703247",
    name: "Test Users",
    balance: "1195.83",
    equity: "1195.83",
    leverage: "1:300",
    accountType: "ECN",
    status: true,

    createdAt: "2025-07-03T10:48:03.769Z",
    time: "00:10:12 AM",
    email: "testuser3@example.com",
  },
  {
    id: "684a7e0f927bba36ce4ed859",
    mt5Account: "250612125",
    name: "Test Users",
    balance: "1728.50",
    equity: "1728.50",
    leverage: "1:400",
    accountType: "ECN",
    status: true,

    createdAt: "2025-06-12T07:13:19.447Z",
    timetaken: "00:03:00 AM",
    email: "testuser4@example.com",
  },
];

export default function Dashboard() {
  return (
    <div className="bg-gradient-to-tl from-indigo-300 via-indigo-200 to-white min-h-screen">
      <div className="p-4 md:p-0 space-y-6 bg-white min-h-screen text-black">
        {/* Welcome Section */}
        <Welcome />

        {/* Top Section: KPI Cards + Chart */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <KpiCardsSection accounts={providedAccounts} />

          {/* Chart Section */}
          <div className="lg:col-span-2">
            <AccountActivityChart />
          </div>
        </div>

        {/* Today Performance */}
        <div className="w-full py-5 mt-5">
          <TodayPerformanceCards />
        </div>

        {/* Mid Section: GlobalProgress + Forex/Crypto Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <GlobalProgress />
          </div>
          <div className="lg:col-span-2">
            <ForexCryptoChart />
          </div>
        </div>

        {/* Transactions Table */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-3 shadow-xl rounded-2xl bg-white p-2">
            <TransactionsTable transactions={providedTransactions} />
          </div>
        </div>

        {/* Accounts Table */}
        <div className="shadow-xl rounded-2xl bg-white p-2">
          <AccountsTable accounts={providedAccounts} />
        </div>
      </div>
    </div>
  );
}
