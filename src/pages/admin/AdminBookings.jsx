import { useEffect, useMemo, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import { allBookings as fallbackBookings } from "../../data/admin";
import { api } from "../../lib/api";

const tabs = ["All", "Confirmed", "Completed", "Cancelled"];

export default function AdminBookings() {
  const [activeTab, setActiveTab] = useState("All");
  const [bookings, setBookings] = useState(fallbackBookings);

  useEffect(() => {
    api("/admin/overview")
      .then((data) => setBookings(data.bookings))
      .catch(() => setBookings(fallbackBookings));
  }, []);

  const filtered = useMemo(() => {
    if (activeTab === "All") return bookings;
    return bookings.filter((b) => b.status === activeTab.toLowerCase());
  }, [activeTab, bookings]);

  return (
    <AdminLayout>
      <h1 className="font-display font-bold text-2xl text-brand-black">Platform Bookings</h1>
      <p className="text-sm text-brand-gray mt-1">All service bookings across the cooperative network.</p>

      <div className="flex flex-wrap gap-2 mt-6 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-sm font-medium px-4 py-2 rounded-full border transition-colors ${
              activeTab === tab
                ? "bg-brand-orange text-white border-brand-orange"
                : "bg-white text-brand-ink border-black/10 hover:border-brand-orange"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-black/10 overflow-hidden">
        <div className="hidden sm:grid grid-cols-[1fr_1.5fr_1.5fr_1.5fr_1fr_1fr] gap-4 px-5 py-3 bg-neutral-50 text-xs font-semibold text-brand-gray uppercase tracking-wide">
          <span>ID</span>
          <span>Customer</span>
          <span>Service</span>
          <span>Worker</span>
          <span>Amount</span>
          <span>Status</span>
        </div>
        <div className="divide-y divide-black/5">
          {filtered.map((b) => (
            <div key={b.id} className="grid sm:grid-cols-[1fr_1.5fr_1.5fr_1.5fr_1fr_1fr] gap-2 sm:gap-4 px-5 py-4 items-center">
              <span className="text-xs text-brand-gray">#{b.id}</span>
              <span className="text-sm font-medium text-brand-black">{b.customer}</span>
              <span className="text-sm text-brand-ink">{b.service}</span>
              <span className="text-sm text-brand-gray">{b.worker || b.workerName}</span>
              <span className="text-sm font-semibold text-brand-black">{b.amount}</span>
              <span>
                <StatusPill status={b.status} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

function StatusPill({ status }) {
  const styles = {
    confirmed: "bg-blue-50 text-blue-700",
    completed: "bg-green-50 text-green-700",
    cancelled: "bg-red-50 text-red-700",
  };
  const labels = { confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled" };
  return <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${styles[status]}`}>{labels[status]}</span>;
}
