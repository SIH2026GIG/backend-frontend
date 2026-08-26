import { useEffect, useState } from "react";
import { Check, X, ShieldCheck, ShieldAlert, Building2, Clock } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import { pendingApplications as initialApplications } from "../../data/admin";
import { api } from "../../lib/api";

export default function AdminVerifyWorkers() {
  const [applications, setApplications] = useState(initialApplications);
  const [decided, setDecided] = useState({}); // id -> "approved" | "rejected"

  useEffect(() => {
    api("/admin/overview")
      .then((data) => setApplications(data.pendingApplications))
      .catch(() => setApplications(initialApplications));
  }, []);

  const handleDecision = async (id, decision) => {
    await api(`/admin/applications?id=${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify({ status: decision }),
    }).catch(() => null);
    setDecided((prev) => ({ ...prev, [id]: decision }));
  };

  const pending = applications.filter((a) => !decided[a.id]);
  const resolved = applications.filter((a) => decided[a.id]);

  return (
    <AdminLayout>
      <h1 className="font-display font-bold text-2xl text-brand-black">Verify Workers</h1>
      <p className="text-sm text-brand-gray mt-1">Review skill profiles and documents before activating profiles.</p>

      {pending.length > 0 ? (
        <div className="space-y-4 mt-6">
          {pending.map((app) => (
            <div key={app.id} className="bg-white rounded-2xl border border-black/10 p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-brand-black text-white flex items-center justify-center font-semibold shrink-0">
                    {app.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-brand-black">{app.name}</p>
                    <p className="text-xs text-brand-gray flex items-center gap-1 mt-0.5">
                      <Building2 size={12} /> {app.cooperative}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-brand-gray bg-neutral-100 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Clock size={11} /> {new Date(app.appliedOn).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {app.skills.map((s) => (
                  <span key={s} className="text-xs font-medium bg-brand-orange/10 text-brand-orange px-2.5 py-1 rounded-full">
                    {s}
                  </span>
                ))}
                <span className="text-xs font-medium text-brand-gray bg-neutral-100 px-2.5 py-1 rounded-full">
                  {app.experience} experience
                </span>
              </div>

              <div className="flex items-center gap-4 mb-4 text-xs">
                <DocStatus label="Government ID" verified={app.idVerified} />
                <DocStatus label="Skill Certificate" verified={app.certVerified} />
              </div>

              <div className="flex gap-3 pt-3 border-t border-black/5">
                <button
                  onClick={() => handleDecision(app.id, "rejected")}
                  className="flex-1 inline-flex items-center justify-center gap-2 border border-black/15 hover:border-red-300 hover:text-red-600 text-brand-ink font-semibold py-2.5 rounded-xl transition-colors"
                >
                  <X size={16} /> Reject
                </button>
                <button
                  onClick={() => handleDecision(app.id, "approved")}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold py-2.5 rounded-xl transition-colors"
                >
                  <Check size={16} /> Approve
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-brand-gray">All applications reviewed. 🎉</p>
        </div>
      )}

      {resolved.length > 0 && (
        <div className="mt-8">
          <h2 className="font-display font-semibold text-lg text-brand-black mb-3">Recently Reviewed</h2>
          <div className="bg-white rounded-2xl border border-black/10 divide-y divide-black/5">
            {resolved.map((app) => (
              <div key={app.id} className="flex items-center justify-between px-5 py-4">
                <div>
                  <p className="text-sm font-semibold text-brand-black">{app.name}</p>
                  <p className="text-xs text-brand-gray mt-0.5">{app.skills.join(", ")}</p>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    decided[app.id] === "approved" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                  }`}
                >
                  {decided[app.id] === "approved" ? "Approved" : "Rejected"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

function DocStatus({ label, verified }) {
  return (
    <span className={`flex items-center gap-1.5 font-medium ${verified ? "text-green-600" : "text-amber-600"}`}>
      {verified ? <ShieldCheck size={14} /> : <ShieldAlert size={14} />}
      {label} {verified ? "verified" : "pending"}
    </span>
  );
}
