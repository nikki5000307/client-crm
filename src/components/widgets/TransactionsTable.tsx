"use client";
import {
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";

type Transaction = {
  type: "deposit" | "withdrawal" | string;
  amount: number;
  status: "Approved" | "Pending" | "Failed" | string;
  date: string;
  processedDate?: string;
  account: string;
  paymentMethod: string;
};

function formatCurrency(amount: number) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString();
}

function TypeBadge({ type }: { type: string }) {
  const isDeposit = type === "deposit";
  const isWithdrawal = type === "withdrawal";

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
        isDeposit
          ? "bg-green-50 text-green-700 border-green-200"
          : isWithdrawal
            ? "bg-red-50 text-red-700 border-red-200"
            : "bg-gray-50 text-gray-700 border-gray-200"
      }`}
    >
      {isDeposit ? (
        <ArrowDownLeft className="w-3 h-3" />
      ) : isWithdrawal ? (
        <ArrowUpRight className="w-3 h-3" />
      ) : (
        <CreditCard className="w-3 h-3" />
      )}
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const statusConfig = {
    Approved: {
      color: "bg-green-50 text-green-700 border-green-200",
      icon: <CheckCircle className="w-3 h-3" />,
    },
    Pending: {
      color: "bg-yellow-50 text-yellow-700 border-yellow-200",
      icon: <Clock className="w-3 h-3" />,
    },
    Failed: {
      color: "bg-red-50 text-red-700 border-red-200",
      icon: <XCircle className="w-3 h-3" />,
    },
  };

  const config = statusConfig[status as keyof typeof statusConfig] || {
    color: "bg-gray-50 text-gray-700 border-gray-200",
    icon: <AlertCircle className="w-3 h-3" />,
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border ${config.color}`}
    >
      {config.icon}
      {status}
    </div>
  );
}

export default function TransactionsTable({
  transactions,
}: {
  transactions: Transaction[];
}) {
  const rows = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-100 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <CreditCard className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Recent Transactions
            </h3>
            <p className="text-sm text-gray-500">
              Monitor client deposits and withdrawals
            </p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-100">
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">
                Account
              </th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">
                Payment Method
              </th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">
                Type
              </th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">
                Amount
              </th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">
                Date Initiated
              </th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">
                Processed Date
              </th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50">
            {rows.map((transaction, idx) => (
              <tr
                key={idx}
                className="hover:bg-blue-50/30 transition-all duration-200 group"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-600 font-mono text-xs font-bold">
                        {transaction.account.slice(-3)}
                      </span>
                    </div>
                    <div className="font-mono text-sm font-medium text-gray-900">
                      {transaction.account}
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center">
                      <CreditCard className="w-3 h-3 text-purple-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">
                      {transaction.paymentMethod}
                    </span>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <TypeBadge type={transaction.type} />
                </td>

                <td className="px-6 py-4">
                  <div
                    className={`text-lg font-bold ${
                      transaction.type === "deposit"
                        ? "text-green-600"
                        : transaction.type === "withdrawal"
                          ? "text-red-600"
                          : "text-gray-700"
                    }`}
                  >
                    {formatCurrency(transaction.amount)}
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="text-sm text-gray-700 font-medium">
                    {formatDate(transaction.date)}
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="text-sm text-gray-700 font-medium">
                    {transaction.processedDate ? (
                      formatDate(transaction.processedDate)
                    ) : (
                      <span className="text-gray-400 italic">Pending</span>
                    )}
                  </div>
                </td>

                <td className="px-6 py-4">
                  <StatusBadge status={transaction.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="bg-gray-50/50 border-t border-gray-100 px-6 py-3">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Total Transactions: {rows.length}</span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Deposits: {rows.filter((t) => t.type === "deposit").length}
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              Withdrawals: {rows.filter((t) => t.type === "withdrawal").length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
