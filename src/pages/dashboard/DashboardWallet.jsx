import { Wallet, ArrowUpRight, ArrowDownLeft, Plus } from "lucide-react";
import DashboardLayout from "../../components/DashboardLayout";
import { walletTransactions } from "../../data/bookings";

export default function DashboardWallet() {
  return (
    <DashboardLayout>
      <h1 className="font-display font-bold text-2xl text-brand-black">Wallet</h1>
      <p className="text-sm text-brand-gray mt-1">Manage your balance and view transaction history.</p>

      <div className="mt-6 bg-brand-black rounded-2xl p-6 text-white flex items-center justify-between">
        <div>
          <p className="text-white/60 text-sm flex items-center gap-1.5">
            <Wallet size={15} /> Current Balance
          </p>
          <p className="font-display font-bold text-3xl mt-1.5">₹421</p>
        </div>
        <button className="inline-flex items-center gap-1.5 bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
          <Plus size={16} /> Add Money
        </button>
      </div>

      <div className="mt-8">
        <h2 className="font-display font-semibold text-lg text-brand-black mb-3">Transaction History</h2>
        <div className="bg-white rounded-2xl border border-black/10 divide-y divide-black/5">
          {walletTransactions.map((t) => (
            <div key={t.id} className="flex items-center justify-between px-5 py-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                    t.type === "credit" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                  }`}
                >
                  {t.type === "credit" ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                </div>
                <div>
                  <p className="text-sm font-medium text-brand-ink">{t.label}</p>
                  <p className="text-xs text-brand-gray mt-0.5">{t.date}</p>
                </div>
              </div>
              <span className={`text-sm font-semibold ${t.type === "credit" ? "text-green-600" : "text-brand-black"}`}>
                {t.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
