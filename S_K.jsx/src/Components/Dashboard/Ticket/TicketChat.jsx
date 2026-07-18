// TicketChat.jsx
import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSendUserMessage } from "../../../Hooks/useSendUserMessage";
import { useGetChatDetailUser } from "../../../Hooks/useGetChatDetailUser";
import { useAcceptTicket } from "../../../Hooks/useAcceptTicket";

// ساختار واقعی هر آیتم داخل ticketMessages:
// { id, userId, text, insertDate, IsSeen, ticketId, isSupport }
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

  const handleCloseChat = () => {
    if (isClosing || chatDetail?.isDone) return;

    acceptTicket(ticketId, {
      onSuccess: () => {
        console.log("تیکت با موفقیت تایید شد");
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
    <div dir="rtl" className="w-full max-w-2xl mx-auto font-sans" style={{ fontFamily: "Vazirmatn, sans-serif" }}>
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm flex flex-col h-[600px]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div>
            <span className="text-sm font-medium text-gray-900">تیکت پشتیبانی</span>
            <div className="font-mono text-[11px] text-gray-400">#{ticketId}</div>
          </div>
          {chatDetail?.isDone ? (
            <span className="text-xs px-3 py-1.5 rounded-full font-medium bg-gray-100 text-gray-500">
              این چت بسته شده است
            </span>
          ) : (
            <button
              onClick={handleCloseChat}
              disabled={isClosing}
              className="text-xs px-3 py-1.5 rounded-full font-medium bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 disabled:opacity-50 transition-colors"
            >
              {isClosing ? "در حال بستن..." : "بستن چت"}
            </button>
          )}
        </div>

        {chatDetail && (
          <div className="px-5 py-3 border-b border-gray-100 bg-amber-50/40">
            <p className="text-sm font-semibold text-gray-900">{chatDetail.problem}</p>
            {chatDetail.describe && chatDetail.describe !== chatDetail.problem && (
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">{chatDetail.describe}</p>
            )}
            <p className="text-[10px] text-gray-400 mt-1.5">
              ثبت شده در {formatFullDate(chatDetail.insetDate)}
            </p>
          </div>
        )}

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4 bg-gray-50">
          {messages.length === 0 ? (
            <p className="text-center text-xs text-gray-400 mt-6">هنوز پیامی ثبت نشده است.</p>
          ) : (
            messages.map((m) => {
              const isUser = m.from === "user";
              return (
                <div key={m.id} className={`flex items-end gap-2 ${isUser ? "flex-row-reverse" : ""}`}>
                  <div
                    className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[11px] font-medium ${isUser ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                      }`}
                  >
                    {initials(m.from)}
                  </div>
                  <div className={`max-w-[75%] flex flex-col ${isUser ? "items-end" : "items-start"}`}>
                    <div
                      className={`px-3.5 py-2.5 text-sm leading-relaxed rounded-2xl ${isUser
                        ? `bg-blue-600 text-white rounded-tl-sm ${m.pending ? "opacity-60" : ""} ${m.failed ? "bg-red-500" : ""}`
                        : "bg-white text-gray-800 border border-gray-200 rounded-tr-sm"
                        }`}
                    >
                      {m.text}
                    </div>
                    <span className="text-[10px] text-gray-400 mt-1 px-1">
                      {m.failed ? "ارسال ناموفق" : m.pending ? "در حال ارسال…" : m.time}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="border-t border-gray-100 bg-white">
          {error && <div className="px-4 pt-2 text-xs text-red-600">{error}</div>}
          <form onSubmit={handleSend} className="flex items-end gap-2 px-4 py-3">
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
              className="flex-1 resize-none max-h-28 px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition disabled:bg-gray-50"
            />
            <button
              type="submit"
              disabled={isSending}
              className="shrink-0 flex items-center justify-center w-9 h-9 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-lg transition"
              aria-label="ارسال پیام"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}