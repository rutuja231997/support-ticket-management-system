import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Save } from "lucide-react";

import FormField from "./FormField";

const defaultValues = {
  title: "",
  description: "",
  priority: "medium",
};

const TicketForm = ({
  initialValues = defaultValues,
  onSubmit,
  loading = false,
  submitLabel = "Create Ticket",
  cancelPath = "/user/dashboard",
  error = null,
}) => {
  const [formData, setFormData] = useState({
    ...defaultValues,
    ...initialValues,
  });

  // Update form values when an existing ticket is loaded for editing.
  useEffect(() => {
    function submitFormData() {
      setFormData({
        ...defaultValues,
        ...initialValues,
      });
    }
    submitFormData();
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      title: formData.title.trim(),
      description: formData.description.trim(),
      priority: formData.priority,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Ticket Title */}
      <FormField
        label="Ticket Title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Enter a short title for your issue"
        required
        disabled={loading}
      />

      {/* Description */}
      <div className="w-full space-y-1.5">
        <label
          htmlFor="description"
          className="block text-sm font-medium text-slate-700"
        >
          Description
          <span className="ml-1 text-red-500">*</span>
        </label>

        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your issue in detail..."
          rows={5}
          required
          disabled={loading}
          className="w-full resize-y rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100"
        />
      </div>

      {/* Priority */}
      <div className="w-full space-y-1.5">
        <label
          htmlFor="priority"
          className="block text-sm font-medium text-slate-700"
        >
          Priority
          <span className="ml-1 text-red-500">*</span>
        </label>

        <select
          id="priority"
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          required
          disabled={loading}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {/* API Error */}
      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Form Actions */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
        <Link
          to={cancelPath}
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          Cancel
        </Link>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save size={17} />
          {loading ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default TicketForm;
