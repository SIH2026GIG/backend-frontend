import { useEffect, useMemo, useState } from "react";
import { MapPin, Clock, Phone, Star, CheckCircle2 } from "lucide-react";
import DashboardLayout from "../../components/DashboardLayout";
import StatusBadge from "../../components/StatusBadge";
import RatingModal from "../../components/RatingModal";
import { bookings as fallbackBookings } from "../../data/bookings";
import { api } from "../../lib/api";

const tabs = ["All", "Confirmed", "Completed", "Cancelled"];

export default function DashboardBookings() {
  const [activeTab, setActiveTab] = useState("All");
  const [ratingTarget, setRatingTarget] = useState(null);
  const [reviews, setReviews] = useState({}); // bookingId -> { rating, comment }
  const [bookings, setBookings] = useState(fallbackBookings);

  useEffect(() => {
    api("/bookings").then(setBookings).catch(() => setBookings(fallbackBookings));
  }, []);

  const filtered = useMemo(() => {
    if (activeTab === "All") return bookings;
    return bookings.filter((b) => b.status === activeTab.toLowerCase());
  }, [activeTab, bookings]);

  const handleReviewSubmit = async ({ bookingId, rating, comment }) => {
    await api("/reviews", {
      method: "POST",
      body: JSON.stringify({ bookingId, rating, comment }),
    }).catch(() => null);
    setReviews((prev) => ({ ...prev, [bookingId]: { rating, comment } }));
    setRatingTarget(null);
  };

  return (
    <DashboardLayout>
      <h1 className="font-display font-bold text-2xl text-brand-black">My Bookings</h1>
      <p className="text-sm text-brand-gray mt-1">Track and manage all your service requests.</p>

      <div className="flex flex-wrap gap-2 mt-6 mb-6">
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

      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((b) => {
            const review = reviews[b.id];
            return (
              <div key={b.id} className="bg-white rounded-2xl border border-black/10 p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs text-brand-gray">#{b.id}</p>
                    <p className="font-semibold text-brand-black mt-0.5">{b.service}</p>
                  </div>
                  <StatusBadge status={b.status} />
                </div>

                <div className="space-y-1.5 text-sm text-brand-gray mb-3">
                  <p className="flex items-center gap-2">
                    <Clock size={14} />
                    {new Date(b.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}, {b.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin size={14} /> {b.address}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-black/5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-brand-black text-white flex items-center justify-center text-xs font-semibold">
                      {b.workerName.charAt(0)}
                    </div>
                    <span className="text-sm text-brand-ink">{b.workerName}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-brand-black">{b.amount}</span>
                    {b.status === "confirmed" && (
                      <button className="w-8 h-8 rounded-full bg-brand-orange/15 flex items-center justify-center text-brand-orange">
                        <Phone size={14} />
                      </button>
                    )}
                  </div>
                </div>

                {b.status === "completed" && (
                  <div className="mt-3 pt-3 border-t border-black/5">
                    {review ? (
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle2 size={15} className="text-green-600" />
                        <span className="text-brand-ink">You rated this</span>
                        <span className="flex items-center gap-0.5 text-brand-orange font-semibold">
                          {review.rating} <Star size={13} className="fill-brand-orange" />
                        </span>
                      </div>
                    ) : (
                      <button
                        onClick={() => setRatingTarget(b)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-orange hover:text-brand-orange-dark"
                      >
                        <Star size={15} /> Rate Service
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-brand-gray">No {activeTab.toLowerCase()} bookings.</p>
        </div>
      )}

      {ratingTarget && (
        <RatingModal
          booking={ratingTarget}
          onClose={() => setRatingTarget(null)}
          onSubmit={handleReviewSubmit}
        />
      )}
    </DashboardLayout>
  );
}
