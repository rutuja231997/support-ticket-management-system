import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../dashboard/DashboardLayout";
import TicketForm from "../../common/TicketForm";
import { createTicket } from "../../../features/slices/userSlice";

const CreateTicket = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.user);

  const handleCreateTicket = async (formData) => {
    try {
      await dispatch(createTicket(formData)).unwrap();
      navigate("/user/tickets");
    } catch (err) {
      console.error("Create ticket failed:", err);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Create Ticket</h2>
          <p className="mt-1 text-sm text-slate-500">
            Submit a support request by providing the details below.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
          <TicketForm
            onSubmit={handleCreateTicket}
            loading={loading}
            error={error}
            submitLabel="Create Ticket"
            cancelPath="/user/dashboard"
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CreateTicket;
