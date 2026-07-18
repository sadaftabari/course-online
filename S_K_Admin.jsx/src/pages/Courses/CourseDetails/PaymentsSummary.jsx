import {  useNavigate } from "react-router-dom";
import { Button } from "reactstrap";

export default function PaymentsSummary({ payments,CourseId,CourseName }) {
  const total = payments?.reduce(
    (sum, p) => sum + Number(p.Paid || 0),
    0
  );
  const navigate = useNavigate();
  const count = payments?.length || 0;

  const lastPayment = payments?.[0];

  return (
    <div className="row g-2 mb-4">

      {/* Total Income */}
      <div className="col-12 col-md-4">
        <div className="card shadow-sm border-0 p-3 h-100">
          <h6 className="text-muted">درآمد کل</h6>
          <h4 className="fw-bold text-success">
            {total?.toLocaleString()} تومان
          </h4>
        </div>
      </div>

      {/* Count */}
      <div className="col-12 col-md-4">
        <div className="card shadow-sm border-0 p-3 h-100">
          <h6 className="text-muted">تعداد پرداخت‌ها</h6>
          <h4 className="fw-bold">
            {count}
          </h4>
        </div>
      </div>

      {/* Last Payment */}
      <div className="col-12 col-md-4">
        <div className="card shadow-sm border-0 p-3 h-100">
          <h6 className="text-muted">آخرین پرداخت</h6>

          <h5 className="mb-0">
            {lastPayment
              ? new Date(lastPayment.PeymentDate).toLocaleDateString("fa-IR")
              : "-"}
          </h5>
        </div>
      </div>
    <Button
  size="sm"
  color="primary"
  onClick={() =>
    navigate(`/CoursePayments`, {
      state: {
        courseId:CourseId,
       
      }
    })
  }
>
  مشاهده
</Button>
    </div>
  );
}