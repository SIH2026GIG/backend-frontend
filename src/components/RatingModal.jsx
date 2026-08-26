import { useState } from "react";
import { Star, X } from "lucide-react";

export default function RatingModal({ booking, onClose, onSubmit }) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (rating === 0) {
      setError("Please select a star rating.");
      return;
    }
    onSubmit({ bookingId: booking.id, rating, comment });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 px-0 sm:px-5">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-sm p-6">
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-display font-semibold text-lg text-brand-black">Rate your service</h2>
          <button onClick={onClose} className="text-brand-gray hover:text-brand-black">
            <X size={20} />
          </button>
        </div>
        <p className="text-sm text-brand-gray mb-5">
          {booking.service} with {booking.workerName}
        </p>

        <div className="flex items-center justify-center gap-1.5 mb-5">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onMouseEnter={() => setHovered(n)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => setRating(n)}
              className="p-0.5"
            >
              <Star
                size={32}
                className={
                  n <= (hovered || rating)
                    ? "text-brand-orange fill-brand-orange"
                    : "text-neutral-200 fill-neutral-200"
                }
              />
            </button>
          ))}
        </div>

        <label className="text-sm font-medium text-brand-ink mb-1.5 block">Comments (optional)</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="How was your experience?"
          rows={3}
          className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent resize-none"
        />

        {error && <p className="text-sm text-red-600 mt-2">{error}</p>}

        <button
          onClick={handleSubmit}
          className="w-full mt-5 inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold py-3 rounded-xl transition-colors"
        >
          Submit Review
        </button>
      </div>
    </div>
  );
}
