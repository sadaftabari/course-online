import { Button } from "reactstrap";
import {
  User,
  Tag,
  Eye,
  Heart,
  MessageCircle,
  Star,
  CheckCircle,
  Monitor
} from "react-feather";

export default function NewsStatsSidebar({ news }) {
  const item = news?.detailsNewsDto;

  if (!item) return null;

  return (
    <div className="d-flex flex-column gap-2">

      {/* Author */}
      <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-2">
          <User size={20} className="text-primary" />
          <div>
            <h6 className="mb-0">نویسنده</h6>


            <small className="text-muted">
              {item.addUserFullName &&
                item.addUserFullName.toLowerCase() !== "null null"
                ? item.addUserFullName
                : "نویسنده ناشناس"}            </small>
          </div>
        </div>

       
      </div>

      {/* Category */}
      <div className="card shadow-sm border-0 p-3 d-flex align-items-center gap-2 flex-row">
        <Tag size={20} className="text-info" />
        <div>
          <h6 className="mb-0">دسته بندی</h6>
          <p className="mb-0 fw-bold">
            {item.newsCatregoryName}
          </p>
        </div>
      </div>

      {/* Views */}
      <div className="card shadow-sm border-0 p-3 d-flex align-items-center gap-2 flex-row">
        <Eye size={20} className="text-primary" />
        <div>
          <h6 className="mb-0">بازدید</h6>
          <p className="mb-0 fw-bold">
            {item.currentView}
          </p>
        </div>
      </div>

      {/* Likes */}
      <div className="card shadow-sm border-0 p-3 d-flex align-items-center gap-2 flex-row">
        <Heart size={20} className="text-danger" />
        <div>
          <h6 className="mb-0">لایک</h6>
          <p className="mb-0 fw-bold">
            {item.currentLikeCount}
          </p>
        </div>
      </div>

      {/* Comments */}
      <div className="card shadow-sm border-0 p-3 d-flex align-items-center gap-2 flex-row">
        <MessageCircle size={20} className="text-success" />
        <div>
          <h6 className="mb-0">دیدگاه‌ها</h6>
          <p className="mb-0 fw-bold">
            {item.commentsCount}
          </p>
        </div>
      </div>

      {/* Rating */}
      <div className="card shadow-sm border-0 p-3 d-flex align-items-center gap-2 flex-row">
        <Star size={20} className="text-warning" />
        <div>
          <h6 className="mb-0">امتیاز</h6>
          <p className="mb-0 fw-bold">
            {item.newsRate?.avg ?? 0}
            <small className="text-muted ms-50">
              ({item.newsRate?.count ?? 0} رأی)
            </small>
          </p>
        </div>
      </div>

      {/* Status */}
      <div className="card shadow-sm border-0 p-3 d-flex align-items-center gap-2 flex-row">
        <CheckCircle
          size={20}
          className={item.active ? "text-success" : "text-danger"}
        />
        <div>
          <h6 className="mb-0">وضعیت</h6>
          <p className="mb-0 fw-bold">
            {item.active ? "فعال" : "غیرفعال"}
          </p>
        </div>
      </div>

      {/* Slider */}
      <div className="card shadow-sm border-0 p-3 d-flex align-items-center gap-2 flex-row">
        <Monitor
          size={20}
          className={item.isSlider ? "text-warning" : "text-secondary"}
        />
        <div>
          <h6 className="mb-0">نمایش در اسلایدر</h6>
          <p className="mb-0 fw-bold">
            {item.isSlider ? "بله" : "خیر"}
          </p>
        </div>
      </div>

    </div>
  );
}