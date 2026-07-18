import { Button } from "reactstrap";
import { User, Users, Star, MessageCircle, CheckCircle } from "react-feather";

export default function CourseStatsSidebar({ course }) {
  return (
    <div className="d-flex flex-column ">

      {/* Teacher */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-2">
          <User size={20} className="text-primary" />
          <div>
            <h6 className="mb-0">نام استاد</h6>
            <small className="text-muted">{course?.teacherName}</small>
          </div>
        </div>

       
      </div>

      {/* Capacity */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <Users size={20} className="text-success" />
        <div>
          <h6 className="mb-0">ظرفیت</h6>
          <p className="mb-0 fw-bold">{course?.capacity}</p>
        </div>
      </div>

      {/* Reservations */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <CheckCircle size={20} className="text-warning" />
        <div>
          <h6 className="mb-0">تعداد رزرو</h6>
          <p className="mb-0 fw-bold">{course?.reserveUserTotal}</p>
        </div>
      </div>

      {/* Rating */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <Star size={20} className="text-warning" />
        <div>
          <h6 className="mb-0">امتیاز</h6>
          <p className="mb-0 fw-bold">{course?.courseRate}</p>
        </div>
      </div>

      {/* Comments */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center gap-2">
        <MessageCircle size={20} className="text-secondary" />
        <div>
          <h6 className="mb-0">نظرات</h6>
          <p className="mb-0 fw-bold">{course?.courseCommentTotal}</p>
        </div>
      </div>

    </div>
  );
}