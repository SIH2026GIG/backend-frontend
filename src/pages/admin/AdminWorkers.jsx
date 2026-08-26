import { useEffect, useMemo, useState } from "react";
import { Search, Star } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import { approvedWorkers } from "../../data/admin";
import { api } from "../../lib/api";

export default function AdminWorkers() {
  const [query, setQuery] = useState("");
  const [workers, setWorkers] = useState(approvedWorkers);

  useEffect(() => {
    api("/admin/overview")
      .then((data) => setWorkers(data.workers))
      .catch(() => setWorkers(approvedWorkers));
  }, []);

  const filtered = useMemo(
    () => workers.filter((w) => w.name.toLowerCase().includes(query.toLowerCase())),
    [query, workers]
  );

  return (
    <AdminLayout>
      <h1 className="font-display font-bold text-2xl text-brand-black">Workers Directory</h1>
      <p className="text-sm text-brand-gray mt-1">All verified workers across cooperative societies.</p>

      <div className="relative mt-6 mb-4 max-w-sm">
        <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gray" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search workers by name..."
          className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
        />
      </div>

      <div className="bg-white rounded-2xl border border-black/10 overflow-hidden">
        <div className="hidden sm:grid grid-cols-[2fr_2fr_1fr_1fr_1fr] gap-4 px-5 py-3 bg-neutral-50 text-xs font-semibold text-brand-gray uppercase tracking-wide">
          <span>Worker</span>
          <span>Skills</span>
          <span>Rating</span>
          <span>Jobs Done</span>
          <span>Status</span>
        </div>
        <div className="divide-y divide-black/5">
          {filtered.map((w) => (
            <div key={w.id} className="grid sm:grid-cols-[2fr_2fr_1fr_1fr_1fr] gap-2 sm:gap-4 px-5 py-4 items-center">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-black text-white flex items-center justify-center text-xs font-semibold shrink-0">
                  {w.name.charAt(0)}
                </div>
                <span className="text-sm font-medium text-brand-black">{w.name}</span>
              </div>
              <span className="text-sm text-brand-gray">{w.skills.join(", ")}</span>
              <span className="text-sm text-brand-ink flex items-center gap-1">
                <Star size={13} className="text-brand-orange fill-brand-orange" /> {w.rating}
              </span>
              <span className="text-sm text-brand-ink">{w.jobsDone}</span>
              <span>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    w.status === "active" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                  }`}
                >
                  {w.status === "active" ? "Active" : "Suspended"}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
