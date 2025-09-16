import KpiCard from "../components/widgets/KpiCard";

import TransactionsTable from "../components/widgets/TransactionsTable";
import AccountsTable from "../components/widgets/AccountsTable";
import Welcome from "../components/widgets/Welcome";
import LineProgressBars from "../components/widgets/LineProgressBars";
import QuarterlySpectrumChart from "../components/widgets/QuarterlySpectrumChart";
import GlobalProgress from "../components/widgets/GlobalProgress";
/*import LineChartThree from "../components/widgets/LineChartThree";*/

import CandleChart from "../components/widgets/CandleChart";
import TodayPerformanceCards from "../components/widgets/TodayPerformanceCards";

type Transaction = {
  id: string;
  type: "deposit" | "withdrawal" | string;
  amount: number;
  status: "Approved" | "Pending" | "Failed" | string;
  date: string;
  processedDate?: string;
  account: string;
  paymentMethod: string;
};

type Account = {
  id: string;
  mt5Account: string;
  name: string;
  balance: string;
  equity: string;
  leverage: string;
  accountType: string;
  status: boolean;
  kycStatus: string;
  createdAt: string;
  totalValue: string;
  email: string;
};

const providedTransactions: Transaction[] = [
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

const providedAccounts: Account[] = [
  {
    id: "68b5661b1483fd7f45337ec3",
    mt5Account: "250901271",
    name: "Test Users",
    balance: "400.00",
    equity: "400.00",
    leverage: "1:100",
    accountType: "BASIC",
    status: true,
    kycStatus: "Verified",
    createdAt: "2025-09-01T09:23:39.485Z",
    totalValue: "800.00",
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
    kycStatus: "Verified",
    createdAt: "2025-08-14T09:36:47.771Z",
    totalValue: "0.00",
    email: "testuser2@example.com",
  },
  {
    id: "68665fe3630c3c5af62fb7fc",
    mt5Account: "250703247",
    name: "Test Users",
    balance: "1195.83",
    equity: "1195.83",
    leverage: "1:300",
    accountType: "GOLD",
    status: true,
    kycStatus: "Verified",
    createdAt: "2025-07-03T10:48:03.769Z",
    totalValue: "2391.66",
    email: "testuser3@example.com",
  },
  {
    id: "684a7e0f927bba36ce4ed859",
    mt5Account: "250612125",
    name: "Test Users",
    balance: "1728.50",
    equity: "1728.50",
    leverage: "1:400",
    accountType: "GOLD",
    status: true,
    kycStatus: "Verified",
    createdAt: "2025-06-12T07:13:19.447Z",
    totalValue: "3457.00",
    email: "testuser4@example.com",
  },
];

export default function Dashboard() {
  return (
    <div className="bg-gradient-to-tl p-0 from-indigo-300 via-indigo-200 to-white min-h-screen">
      <div className="p-4 md:p-0 space-y-6 bg-white min-h-screen text-black">
        {/* Welcome Section */}
        <Welcome />

        {/* Top Section: Line Chart + KPI Cards */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 ">
          {/* Right - KPI Cards */}
          <div className="grid grid-cols-2 gap-4">
            <KpiCard
              label="Total Balance"
              value="$128.4k"
              delta="↑ 8.1% from last month"
            />
            <KpiCard label="Total Deposits" value="1,245" delta="↑ 2.4%" />
            <KpiCard label="Total Withdrawals" value="86" delta="↓ 1.2%" />
            <KpiCard label="MT5 Accounts" value="27" />
          </div>
          {/*candlechart */}
          <div className="xl:col-span-2 rounded-2xl bg-white p-2">
            <CandleChart />
          </div>

          {/* Left - LineChartThree */}
          {/*<div className="xl:col-span-2 transform transition-all duration-300 hover:scale-105 hover:shadow-lg rounded-2xl bg-white p-2">
            <LineChartThree />
          </div>*/}
        </div>

        {/* Today's Performance Cards */}
        <TodayPerformanceCards />

        {/* Mid Section: Pie, GlobalProgress, Candlestick */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="shadow-2xl rounded-2xl bg-white ">
            <GlobalProgress />
          </div>
          <div className="hover:shadow-2xl rounded-2xl bg-white p-2">
            <QuarterlySpectrumChart />
          </div>

          <div className="xl:col-span-1 shadow-xl rounded-2xl bg-white p-2">
            {/* Candlestick Chart */}
            <LineProgressBars />
          </div>
        </div>

        {/* Bottom Section: Transactions + Quarterly Spectrum */}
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
