import { Badge } from "reactstrap";
import {
  Phone,
  Mail,
  CreditCard,
  MapPin,
  Calendar,
  User,
  Linkedin,
  Send,
  Percent,
  Bell
} from "react-feather";

export default function UserStatsSidebar({ user }) {

  return (
    <div className="d-flex flex-column gap-1">

      {/* Mobile */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <Phone size={20} className="text-primary" />
        <div>
          <h6 className="mb-0">شماره موبایل</h6>
          <p className="mb-0 fw-bold">
            {user?.phoneNumber || "-"}
          </p>
        </div>
      </div>

      {/* Email */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <Mail size={20} className="text-info" />
        <div>
          <h6 className="mb-0">ایمیل</h6>
          <p className="mb-0 fw-bold text-break">
            {user?.gmail || "-"}
          </p>
        </div>
      </div>

      {/* National Code */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <CreditCard size={20} className="text-warning" />
        <div>
          <h6 className="mb-0">کد ملی</h6>
          <p className="mb-0 fw-bold">
            {user?.nationalCode || "-"}
          </p>
        </div>
      </div>

      {/* Gender */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <User size={20} className="text-success" />
        <div>
          <h6 className="mb-0">جنسیت</h6>
          <p className="mb-0 fw-bold">
           {user?.gender ? "آقا" : "خانم"}
          </p>
        </div>
      </div>

      {/* Birthday */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <Calendar size={20} className="text-danger" />
        <div>
          <h6 className="mb-0">تاریخ تولد</h6>
          <p className="mb-0 fw-bold">
          {user?.birthDay
  ? new Date(user.birthDay).toLocaleDateString("fa-IR")
  : "-"}
          </p>
        </div>
      </div>

      {/* Profile Completion */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <Percent size={20} className="text-primary" />
        <div>
          <h6 className="mb-0">تکمیل پروفایل</h6>
          <Badge color="light-success">
            {100-user?.profileCompletionPercentage ?? 0}%
          </Badge>
        </div>
      </div>

      {/* Address */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <MapPin size={20} className="text-secondary" />
        <div>
          <h6 className="mb-0">آدرس</h6>
          <small className="text-muted">
            {user?.homeAdderess || "-"}
          </small>
        </div>
      </div>

      {/* LinkedIn */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <Linkedin size={20} className="text-primary" />
        <div>
          <h6 className="mb-0">LinkedIn</h6>
          <small className="text-muted">
            {user?.linkdinProfile || "-"}
          </small>
        </div>
      </div>

      {/* Telegram */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <Send size={20} className="text-info" />
        <div>
          <h6 className="mb-0">تلگرام</h6>
          <small className="text-muted">
            {user?.telegramLink || "-"}
          </small>
        </div>
      </div>

      {/* Notifications */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <Bell size={20} className="text-warning" />
        <div>
          <h6 className="mb-0">دریافت اعلان</h6>
          <Badge color={user?.receiveMessageEvent ? "light-success" : "light-danger"}>
            {user?.receiveMessageEvent ? "فعال" : "غیرفعال"}
          </Badge>
        </div>
      </div>

    </div>
  );
}