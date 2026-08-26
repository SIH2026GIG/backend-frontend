export default function RoleToggle({ role, setRole }) {
  return (
    <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-neutral-100 mb-6">
      {["customer", "worker"].map((r) => (
        <button
          key={r}
          type="button"
          onClick={() => setRole(r)}
          className={`text-sm font-semibold py-2.5 rounded-lg transition-colors capitalize ${
            role === r ? "bg-white text-brand-black shadow-sm" : "text-brand-gray hover:text-brand-ink"
          }`}
        >
          {r === "customer" ? "I need a service" : "I'm a worker"}
        </button>
      ))}
    </div>
  );
}
