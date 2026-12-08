const PriorityBadge = ({ priority }) => {
  const priorityStyles = {
    low: "bg-slate-100 text-slate-600",
    medium: "bg-orange-50 text-orange-700",
    high: "bg-red-50 text-red-700",
  };

  const normalizedPriority = priority?.toLowerCase();

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        priorityStyles[normalizedPriority] || "bg-slate-100 text-slate-600"
      }`}
    >
      {priority || "Unknown"}
    </span>
  );
};
export default PriorityBadge;
