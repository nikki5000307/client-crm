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

function Badge({
  children,
  tone = "zinc",
}: {
  children: React.ReactNode;
  tone?: "zinc" | "indigo" | "emerald" | "amber";
}) {
  const tones: Record<string, string> = {
    zinc: "bg-zinc-100 text-zinc-700 border border-zinc-300 hover:bg-zinc-200 transition-colors",
    indigo:
      "bg-indigo-100 text-indigo-700 border border-indigo-300 hover:bg-indigo-200 transition-colors",
    emerald:
      "bg-emerald-100 text-emerald-700 border border-emerald-300 hover:bg-emerald-200 transition-colors",
    amber:
      "bg-amber-100 text-amber-700 border border-amber-300 hover:bg-amber-200 transition-colors",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString();
}

export default function AccountsTable({ accounts }: { accounts: Account[] }) {
  const rows = [...accounts].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white text-black shadow-md hover:shadow-lg transition-shadow duration-500 animate-fadeIn">
      {/* Header */}
      <div className="bg-zinc-100 px-4 py-3 text-sm font-semibold tracking-wide border-b border-zinc-200">
        Accounts
      </div>

      {/* Table */}
      <div className="overflow-x-auto ">
        <table className="min-w-full divide-y divide-zinc-200 text-sm">
          <thead className="bg-white">
            <tr>
              {[
                "Name",
                "MT5",
                "Type",
                "Leverage",
                "Balance",
                "Equity",
                "Total",
                "Created",
                "KYC",
                "Status",
              ].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 font-bold text-zinc-600 uppercase tracking-wide text-lx"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-zinc-200">
            {rows.map((a, idx) => (
              <tr
                key={a.id}
                className="bg-white hover:bg-zinc-50 transition-colors duration-300 ease-in-out transform hover:scale-[1.01] hover:shadow-sm"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <td className="px-4 py-3 font-mono text-xs text-black">
                  {a.mt5Account}
                </td>
                <td className="px-4 py-3 font-medium">
                  {a.name}
                  <p className="text-xs text-zinc-500">{a.email}</p>
                </td>
                <td className="px-4 py-3">
                  <Badge tone={a.accountType === "GOLD" ? "amber" : "indigo"}>
                    {a.accountType}
                  </Badge>
                </td>
                <td className="px-4 py-3">{a.leverage}</td>
                <td className="px-4 py-3 font-semibold text-emerald-600">
                  ${a.balance}
                </td>
                <td className="px-4 py-3 text-blue-600">${a.equity}</td>
                <td className="px-4 py-3 text-violet-600">${a.totalValue}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {formatDate(a.createdAt)}
                </td>
                <td className="px-4 py-3">
                  <Badge tone={a.kycStatus === "Verified" ? "emerald" : "zinc"}>
                    {a.kycStatus}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge tone={a.status ? "emerald" : "zinc"}>
                    {a.status ? "Active" : "Inactive"}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
