"use client";

import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

// Pages
import Dashboard from "../pages/Dashboard";
import TransferPage from "./FinancialOperations/Transferpage";
import TransactionsPage from "./FinancialOperations/TransactionhistoryPage";
import OpenNewAccount from "./MyAccountPages/OpenNewAccount";
import AccountList from "./MyAccountPages/AccountList";
import CreatePartnerAccount from "./PartnerZonePages/CreateNewPartnerAccount";
import TradingContest from "./MyAccountPages/TradingContest";
import TradingPlatform from "./TradingPlatform/TradingPlatform";
import Refer from "./ReferAFriend/Refer";
import TermsAndConditions from "./CopytradingPages/TermsConditions";
import CopyRequest from "./CopytradingPages/CopyRequest";
import MasterPage from "./CopytradingPages/MasterPage";
import IBWithdrawalPage from "./PartnerZonePages/IBWithdrawalPage";

import DepositPage from "./FinancialOperations/DepositPage";
import MyEnquiryPage from "./CustomerSupportpage/MyEnquiryPage";
import PartnerDashboard from "./PartnerZonePages/PartnerDashboard";
import IBCommissionPage from "./PartnerZonePages/IbCommissionPage";
import WithdrawalPage from "./FinancialOperations/WithdrawalPage";

// Profile Page
import ProfilePage from "../components/widgets/ProfilePage";

export default function Layout() {
  return (
    <div className="flex h-screen bg-gray-50 text-gray-900">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        <Topbar />

        <main className="flex-1 overflow-y-auto p-6">
          <Routes>
            {/* Dashboard */}
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Financial Operations */}
            <Route path="/transfer" element={<TransferPage />} />
            <Route path="/transfer-history" element={<TransactionsPage />} />
            <Route path="/deposit" element={<DepositPage />} />
            <Route path="/withdrawal" element={<WithdrawalPage />} />

            {/* My Account */}
            <Route path="/account-list" element={<AccountList />} />
            <Route path="/open-account" element={<OpenNewAccount />} />

            {/* Partner */}
            <Route path="/partner/create" element={<CreatePartnerAccount />} />
            <Route path="/partner/withdrawal" element={<IBWithdrawalPage />} />
            <Route path="/partner/dashboard" element={<PartnerDashboard />} />
            <Route path="/partner/commission" element={<IBCommissionPage />} />

            {/* Refer a Friend */}
            <Route path="/refer" element={<Refer />} />

            {/* Trading */}
            <Route path="/trading-contest" element={<TradingContest />} />
            <Route path="/platforms" element={<TradingPlatform />} />

            {/* Copy Trading */}
            <Route path="/copy/terms" element={<TermsAndConditions />} />
            <Route path="/copy/request" element={<CopyRequest />} />
            <Route path="/copy/master" element={<MasterPage />} />

            {/* Customer Support */}
            <Route path="/support" element={<MyEnquiryPage />} />

            {/* Profile Page */}
            <Route path="/profile" element={<ProfilePage />} />

            {/* Default → Dashboard */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
