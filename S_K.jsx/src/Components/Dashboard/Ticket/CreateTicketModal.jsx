import { useState } from "react";
import { X } from "lucide-react";
import { useCreateTicket } from "../../../Hooks/useCreateTicket";

export default function CreateTicketModal({
  isOpen,
  onClose,
  onSuccess,
}) {
  const [problem, setProblem] = useState("");

  const { mutate, isPending } = useCreateTicket();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!problem.trim()) return;

    mutate(
      {
        problem: problem,
        describe: problem,
        errorId: null,
        ticketTypeId: null,
      },
      {
        onSuccess: (data) => {
          setProblem("");
          onClose();

          if (onSuccess) {
            onSuccess(data);
          }
        },
      }
    );
  };

  if (!isOpen) return null;

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
    >
      <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-xl">

        <button
          onClick={onClose}
          className="absolute left-4 top-4 text-gray-400 hover:text-red-500"
        >
          <X size={20} />
        </button>

        <h2 className="text-xl font-bold mb-2">
          ایجاد تیکت
        </h2>

        <p className="text-sm text-gray-500 mb-5">
          لطفاً مشکل خود را شرح دهید.
        </p>

        <form onSubmit={handleSubmit}>

          <textarea
            rows={5}
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="شرح مشکل..."
            className="w-full border rounded-xl p-3 resize-none focus:outline-none focus:ring-2 focus:ring-[#3E8D88]"
          />

          <div className="flex justify-end gap-3 mt-5">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl border"
            >
              انصراف
            </button>

            <button
              type="submit"
              disabled={isPending}
              className="px-5 py-2 rounded-xl bg-[#3E8D88] text-white disabled:opacity-50"
            >
              {isPending ? "در حال ثبت..." : "ثبت تیکت"}
            </button>

          </div>
        </form>
      </div>
    </div>
  );
}