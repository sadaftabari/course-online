// TicketChat.jsx
import { useState, useRef, useEffect } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import { useSendUserMessage } from "../../../Hooks/useSendUserMessage";
import { useGetChatDetailUser } from "../../../Hooks/useGetChatDetailUser";
import { useAcceptTicket } from "../../../Hooks/useAcceptTicket";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useAddOverview } from "../../../Hooks/useAddOverview";

const normalizeMessage = (raw) => ({
  id: raw.id,
  from: raw.isSupport ? "agent" : "user",
  text: raw.text ?? "",
  time: raw.insertDate
    ? new Date(raw.insertDate).toLocaleTimeString("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
    })
    : "",
});

const formatFullDate = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleString("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

export default function TicketChat() {
  const { id: ticketId } = useParams();
const [showOverviewModal, setShowOverviewModal] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);

  const {
    data: chatDetail,
    isLoading: isLoadingChat,
    isError: isChatError,
    refetch: refetchChat,
  } = useGetChatDetailUser(ticketId);

  const { mutateAsync: sendUserMessage, isPending: isSending } = useSendUserMessage();
  const { mutate: acceptTicket, isPending: isClosing } = useAcceptTicket();
const { mutate: addOverview, isPending: isAddingOverview } = useAddOverview();
  const handleCloseChat = () => {
    if (isClosing || chatDetail?.isDone) return;

    acceptTicket(ticketId, {
      onSuccess: () => {
        console.log("تیکت با موفقیت بسته شد");
        setShowOverviewModal(true);
        refetchChat?.();
      },
      onError: (error) => {
        console.error(error);
      },
    });
  };

  useEffect(() => {
    if (!chatDetail) return;
    setMessages((chatDetail.ticketMessages ?? []).map(normalizeMessage));
  }, [chatDetail]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || isSending || !ticketId) return;

    setError(null);
    setDraft("");

    const tempId = `temp-${Date.now()}`;
    const time = new Date().toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { id: tempId, from: "user", text, time, pending: true }]);

    try {
      await sendUserMessage({ text, ticketId });
      setMessages((prev) =>
        prev.map((m) => (m.id === tempId ? { ...m, pending: false } : m))
      );
    } catch (err) {
      setMessages((prev) =>
        prev.map((m) => (m.id === tempId ? { ...m, pending: false, failed: true } : m))
      );
      setError("ارسال پیام انجام نشد. دوباره تلاش کنید.");
    }
  };

  const initials = (from) => (from === "user" ? "شما" : "پشتیبانی");

  if (isLoadingChat) {
    return (
      <div dir="rtl" className="w-full max-w-2xl mx-auto font-sans flex items-center justify-center h-[600px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-3 text-sm text-gray-500">در حال بارگذاری گفتگو...</p>
        </div>
      </div>
    );
  }

  if (isChatError) {
    return (
      <div dir="rtl" className="w-full max-w-2xl mx-auto font-sans flex items-center justify-center h-[600px]">
        <p className="text-sm text-red-600">خطا در دریافت اطلاعات تیکت</p>
      </div>
    );
  }

  return (
   <div
  dir="rtl"
  className="w-full max-w-2xl mx-auto font-sans"
  style={{ fontFamily: "Vazirmatn, sans-serif" }}
>
  <div className="flex flex-col h-[600px] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">

    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-700">
      <div>
        <span className="text-sm font-medium text-gray-900 dark:text-white">
          تیکت پشتیبانی
        </span>
        <div className="font-mono text-[11px] text-gray-400 dark:text-gray-500">
          #{ticketId}
        </div>
      </div>

      {chatDetail?.isDone ? (
        <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-500 dark:bg-gray-800 dark:text-gray-300">
          این چت بسته شده است
        </span>
      ) : (
        <button
          onClick={handleCloseChat}
          disabled={isClosing}
          className="rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-100 disabled:opacity-50 dark:border-red-700 dark:bg-red-900/30 dark:text-red-300 dark:hover:bg-red-900/50"
        >
          {isClosing ? "در حال بستن..." : "بستن چت"}
        </button>
      )}
    </div>

    {chatDetail && (
      <div className="border-b border-gray-100 bg-amber-50/40 px-5 py-3 dark:border-gray-700 dark:bg-amber-900/20">
        <p className="text-sm font-semibold text-gray-900 dark:text-white">
          {chatDetail.problem}
        </p>

        {chatDetail.describe &&
          chatDetail.describe !== chatDetail.problem && (
            <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-gray-300">
              {chatDetail.describe}
            </p>
          )}

        <p className="mt-1.5 text-[10px] text-gray-400 dark:text-gray-500">
          ثبت شده در {formatFullDate(chatDetail.insetDate)}
        </p>
      </div>
    )}

    <div
      ref={scrollRef}
      className="flex-1 space-y-4 overflow-y-auto bg-gray-50 px-5 py-4 dark:bg-gray-950"
    >
      {messages.length === 0 ? (
        <p className="mt-6 text-center text-xs text-gray-400 dark:text-gray-500">
          هنوز پیامی ثبت نشده است.
        </p>
      ) : (
        messages.map((m) => {
          const isUser = m.from === "user";

          return (
            <div
              key={m.id}
              className={`flex items-end gap-2 ${
                isUser ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-medium ${
                  isUser
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-200"
                }`}
              >
                {initials(m.from)}
              </div>

              <div
                className={`flex max-w-[75%] flex-col ${
                  isUser ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    isUser
                      ? `bg-blue-600 text-white rounded-tl-sm ${
                          m.pending ? "opacity-60" : ""
                        } ${m.failed ? "bg-red-500" : ""}`
                      : "rounded-tr-sm border border-gray-200 bg-white text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                  }`}
                >
                  {m.text}
                </div>

                <span className="mt-1 px-1 text-[10px] text-gray-400 dark:text-gray-500">
                  {m.failed
                    ? "ارسال ناموفق"
                    : m.pending
                    ? "در حال ارسال…"
                    : m.time}
                </span>
              </div>
            </div>
          );
        })
      )}
    </div>

    <div className="border-t border-gray-100 bg-white dark:border-gray-700 dark:bg-gray-900">
      {error && (
        <div className="px-4 pt-2 text-xs text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSend}
        className="flex items-end gap-2 px-4 py-3"
      >
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend(e);
            }
          }}
          rows={1}
          placeholder="پیام خود را بنویسید…"
          disabled={isSending}
          className="max-h-28 flex-1 resize-none rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500 dark:focus:border-blue-500 dark:focus:ring-blue-900"
        />

        <button
          type="submit"
          disabled={isSending}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-700 disabled:bg-blue-400"
          aria-label="ارسال پیام"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>
    </div>

  </div>
  {showOverviewModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

    <div className="w-[350px] rounded-xl bg-white p-5 shadow-lg dark:bg-gray-800">

      <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
        ثبت نظر درباره پشتیبانی
      </h3>


      <Formik
        initialValues={{
          overview: "",
          rate: 5,
          solved: true,
        }}

    

        onSubmit={(values) => {

          addOverview(
            {
              ...values,
              rate: Number(values.rate),
              ticketId,
            },
            {
              onSuccess: () => {
                setShowOverviewModal(false);
              },
            }
          );

        }}

      >

      {({errors, touched}) => (

        <Form>

          <Field
            as="textarea"
            name="overview"
            placeholder="نظر خود را بنویسید..."
            className="mb-2 w-full rounded-lg border p-3 text-sm dark:bg-gray-700 dark:text-white"
          />


          {errors.overview && touched.overview && (
            <p className="mb-3 text-xs text-red-500">
              {errors.overview}
            </p>
          )}



          <Field
            as="select"
            name="rate"
            className="mb-4 w-full rounded-lg border p-2 dark:bg-gray-700"
          >
            <option value={1}>خیلی ضعیف</option>
            <option value={2}>ضعیف</option>
            <option value={3}>متوسط</option>
            <option value={4}>خوب</option>
            <option value={5}>بسیار خوب</option>
          </Field>



          <label className="mb-4 flex items-center gap-2 text-sm">

            <Field
              type="checkbox"
              name="solved"
            />

            مشکل حل شد

          </label>



          <div className="flex justify-end gap-2">

            <button
              type="button"
              onClick={() => setShowOverviewModal(false)}
              className="rounded-lg bg-gray-200 px-4 py-2 text-sm"
            >
              لغو
            </button>


            <button
              type="submit"
              disabled={isAddingOverview}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white"
            >
              {isAddingOverview ? "در حال ارسال..." : "ثبت نظر"}
            </button>

          </div>

        </Form>

      )}

      </Formik>

    </div>

  </div>
)}
</div>
  );
}