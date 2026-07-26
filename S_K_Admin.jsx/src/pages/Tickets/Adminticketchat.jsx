// AdminTicketChat.jsx
import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Card, CardHeader, CardBody, CardFooter, Badge, Spinner, Input, Button } from "reactstrap";
import { Send } from "react-feather";
import { useSendAdminMessage } from "../../utility/hooks/useSendAdminMessage";
import { useGetChatDetailUser } from "../../utility/hooks/useGetChatDetailUser";

const statusColor = {
  "در حال بررسی": "warning",
  "بسته شده": "secondary",
};

const normalizeMessage = (raw) => ({
  id: raw.id,
  from: raw.isSupport ? "admin" : "user",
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

export default function AdminTicketChat() {
  const { id: ticketId } = useParams();

  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);

  const {
    data: chatDetail,
    isLoading: isLoadingChat,
    isError: isChatError,
  } = useGetChatDetailUser(ticketId);

  const { mutateAsync: sendAdminMessage, isPending: isSending } = useSendAdminMessage();

  useEffect(() => {
    if (!chatDetail) return;
    setMessages((chatDetail.ticketMessages ?? []).map(normalizeMessage));
    console.log("chatDetail",chatDetail);

  }, [chatDetail]);

  const ticketStatus = chatDetail?.isDone ? "بسته شده" : "در حال بررسی";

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
    setMessages((prev) => [...prev, { id: tempId, from: "admin", text, time, pending: true }]);

    try {
      await sendAdminMessage({ text, ticketId });
      console.log("calling seen");

      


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

  const initials = (from) => (from === "admin" ? "پ" : "ک");

  if (isLoadingChat) {
    return (
      <Card className="d-flex align-items-center justify-content-center" style={{ height: 600 }}>
        <div className="text-center">
          <Spinner color="primary" />
          <p className="mt-2 text-muted small">در حال بارگذاری گفتگو...</p>
        </div>
      </Card>
    );
  }

  if (isChatError) {
    return (
      <Card className="d-flex align-items-center justify-content-center" style={{ height: 600 }}>
        <p className="text-danger small mb-0">خطا در دریافت اطلاعات تیکت</p>
      </Card>
    );
  }

  return (
    <div dir="rtl">
      <Card className="d-flex flex-column" style={{ height: 600 }}>
        <CardHeader className="d-flex align-items-center justify-content-between border-bottom py-1">
          <div>
            <h6 className="mb-0">پاسخ‌گویی به تیکت</h6>
            <small className="text-muted font-monospace">#{ticketId}</small>
          </div>
          <Badge color={statusColor[ticketStatus]} pill>
            {ticketStatus}
          </Badge>
        </CardHeader>

        {chatDetail && (
          <div className="px-2 py-75 border-bottom bg-light-warning">
            <p className="fw-bolder mb-0">{chatDetail.problem}</p>
            {chatDetail.describe && chatDetail.describe !== chatDetail.problem && (
              <p className="text-muted small mb-0 mt-25">{chatDetail.describe}</p>
            )}
            <p className="text-muted mb-0 mt-25" style={{ fontSize: "0.7rem" }}>
              ثبت شده در {formatFullDate(chatDetail.insetDate)}
            </p>
          </div>
        )}

        <CardBody
          ref={scrollRef}
          className="flex-grow-1 overflow-auto py-1"
          style={{ backgroundColor: "#f8f8f8" }}
        >
          {messages.length === 0 ? (
            <p className="text-center text-muted small mt-3">هنوز پیامی ثبت نشده است.</p>
          ) : (
            messages.map((m) => {
              const isSelf = m.from === "admin";
              return (
                <div
                  key={m.id}
                  className={`d-flex align-items-end mb-1 gap-1 ${isSelf ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 ${isSelf ? "bg-primary text-white" : "bg-secondary bg-opacity-25 text-dark"
                      }`}
                    style={{ width: 28, height: 28, fontSize: "0.65rem" }}
                  >
                    {initials(m.from)}
                  </div>

                  <div className={`d-flex flex-column ${isSelf ? "align-items-end" : "align-items-start"}`} style={{ maxWidth: "75%" }}>
                    <div
                      className={`px-1 py-50 rounded-3 small ${isSelf
                        ? `bg-primary text-white ${m.pending ? "opacity-50" : ""} ${m.failed ? "bg-danger" : ""}`
                        : "bg-white border"
                        }`}
                    >
                      {m.text}
                    </div>
                    <span className="text-muted mt-25" style={{ fontSize: "0.65rem" }}>
                      {m.failed ? "ارسال ناموفق" : m.pending ? "در حال ارسال…" : m.time}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </CardBody>

        <CardFooter className="border-top bg-white py-1">
          {error && <div className="text-danger small mb-1">{error}</div>}
          <form onSubmit={handleSend} className="d-flex align-items-end gap-1">
            <Input
              type="textarea"
              rows="1"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
              placeholder="پاسخ خود را بنویسید…"
              disabled={isSending}
              className="flex-grow-1"
              style={{ resize: "none", maxHeight: 110 }}
            />
            <Button type="submit" color="primary" disabled={isSending} className="d-flex align-items-center justify-content-center p-50">
              <Send size={16} />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}