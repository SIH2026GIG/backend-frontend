import { TrendingUp, AlertCircle, Sparkles } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import { demandForecast, weeklyTrend } from "../../data/forecast";

export default function AdminForecasting() {
  const maxBookings = Math.max(...weeklyTrend.map((d) => d.bookings));
  const understaffed = demandForecast.filter((d) => d.workersNeeded > d.workersAvailable);

  return (
    <AdminLayout>
      <div className="flex items-center gap-2 mb-1">
        <Sparkles size={18} className="text-brand-orange" />
        <h1 className="font-display font-bold text-2xl text-brand-black">AI Demand Forecasting</h1>
      </div>
      <p className="text-sm text-brand-gray mb-6">
        Predicted service demand and workforce allocation for the next 7 days, based on historical booking trends.
      </p>

      {/* Weekly trend chart */}
      <div className="bg-white rounded-2xl border border-black/10 p-6 mb-6">
        <h2 className="font-display font-semibold text-lg text-brand-black mb-1 flex items-center gap-2">
          <TrendingUp size={18} className="text-brand-orange" /> Weekly Booking Trend
        </h2>
        <p className="text-xs text-brand-gray mb-5">Actual bookings this week vs. predicted next week (+15% avg.)</p>

        <div className="flex items-end justify-between gap-2 h-40">
          {weeklyTrend.map((d) => {
            const heightPct = (d.bookings / maxBookings) * 100;
            const predictedPct = ((d.bookings * 1.15) / maxBookings) * 100;
            return (
              <div key={d.day} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                <div className="w-full flex items-end justify-center gap-1 h-full">
                  <div
                    className="w-1/2 bg-brand-black rounded-t-md"
                    style={{ height: `${heightPct}%` }}
                    title={`${d.bookings} bookings`}
                  />
                  <div
                    className="w-1/2 bg-brand-orange/40 rounded-t-md"
                    style={{ height: `${predictedPct}%` }}
                    title="Predicted"
                  />
                </div>
                <span className="text-[11px] text-brand-gray">{d.day}</span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-4 mt-4 text-xs text-brand-gray">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-brand-black inline-block" /> Actual</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-brand-orange/40 inline-block" /> Predicted</span>
        </div>
      </div>

      {/* Understaffed alert */}
      {understaffed.length > 0 && (
        <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6">
          <AlertCircle size={18} className="text-amber-600 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800">
            <span className="font-semibold">{understaffed.length} service categories</span> are predicted to be understaffed
            next week — consider onboarding more workers or reallocating from cooperatives with surplus capacity.
          </p>
        </div>
      )}

      {/* Workforce allocation table */}
      <div className="bg-white rounded-2xl border border-black/10 overflow-hidden">
        <div className="px-5 py-4 border-b border-black/5">
          <h2 className="font-display font-semibold text-lg text-brand-black">Workforce Allocation Suggestions</h2>
        </div>
        <div className="hidden sm:grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-4 px-5 py-3 bg-neutral-50 text-xs font-semibold text-brand-gray uppercase tracking-wide">
          <span>Service</span>
          <span>Predicted Demand</span>
          <span>Workers Available</span>
          <span>Workers Needed</span>
          <span>Gap</span>
        </div>
        <div className="divide-y divide-black/5">
          {demandForecast.map((d) => {
            const gap = d.workersNeeded - d.workersAvailable;
            return (
              <div key={d.service} className="grid sm:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-2 sm:gap-4 px-5 py-4 items-center">
                <span className="text-sm font-medium text-brand-black">{d.service}</span>
                <span className="text-sm text-brand-ink">{d.predicted} bookings</span>
                <span className="text-sm text-brand-gray">{d.workersAvailable}</span>
                <span className="text-sm text-brand-gray">{d.workersNeeded}</span>
                <span>
                  {gap > 0 ? (
                    <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                      Need +{gap}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full">
                      Sufficient
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
}
