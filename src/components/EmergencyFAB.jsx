import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

export default function EmergencyFAB() {
  return (
    <Link
      to="/emergency"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold text-sm pl-3.5 pr-4 py-3 rounded-full shadow-lg shadow-red-600/30 transition-colors"
    >
      <AlertTriangle size={18} />
      SOS
    </Link>
  );
}
