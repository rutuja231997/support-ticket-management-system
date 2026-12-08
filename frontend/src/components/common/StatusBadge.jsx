const StatusBadge = ({ status }) => {
  const statusStyles = {
    open: "bg-amber-50 text-amber-700",
    "in progress": "bg-blue-50 text-blue-700",
    resolved: "bg-green-50 text-green-700",
  };

  const normalizedStatus = status?.toLowerCase();

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        statusStyles[normalizedStatus] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status || "Unknown"}
    </span>
  );
};

export default StatusBadge;
