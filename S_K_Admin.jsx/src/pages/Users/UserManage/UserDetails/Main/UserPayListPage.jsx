import React, { useMemo, useState } from "react";
import { useUserPayList } from "../../../../../utility/hooks/useUserPayList";
import { Spinner, Input } from "reactstrap";

export default function UserPayListPage({ studentId }) {
    const [courseId, setCourseId] = useState("");

    const { data, isLoading, error } = useUserPayList({
        StudentId: studentId,
        CourseId: courseId || undefined,
    });
    const totalPay = data?.reduce((sum, item) => {
        if (item.accept) {
            return sum + Number(item.paid || item.Paid || 0);
        }
        return sum;
    }, 0);
    const { data: allPayments } = useUserPayList({
        StudentId: studentId,
    });
    const courseOptions = useMemo(() => {
        if (!data) return [];

        const map = new Map();

        allPayments.forEach((item) => {
            if (item.course) {
                map.set(item.course.courseId, {
                    id: item.course.courseId,
                    title: item.course.title,
                });
            }
        });

        return Array.from(map.values());
    }, [allPayments]);

    return (
        <div className="container mt-4">

            {/* Title */}
            <h4 className="mb-3 fw-bold">لیست پرداخت‌های کاربر</h4>
            <h5 className="mb-3">
                مجموع پرداخت‌ها:{" "}
                <span className="text-success">
                    {Number(totalPay || 0).toLocaleString()} تومان
                </span>
            </h5>
            {/* Filter */}
            <div className="mb-3">
                <select
                    className="form-select"
                    value={courseId}
                    onChange={(e) => setCourseId(e.target.value)}
                >
                    <option value="">همه دوره‌ها</option>

                    {courseOptions.map((course) => (
                        <option key={course.id} value={course.id}>
                            {course.title}
                        </option>
                    ))}
                </select>
            </div>

            {/* Loading */}
            {isLoading && (
                <div className="text-center my-4">
                    <Spinner />
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="alert alert-danger">
                    خطا در دریافت اطلاعات
                </div>
            )}

            {/* Table */}
            {!isLoading && (
                <div className="table-responsive">
                    <table className="table table-striped table-hover align-middle">

                        <thead className="table-dark">
                            <tr>
                                <th>نام دوره</th>
                                <th>کد دوره</th>
                                <th>مبلغ پرداختی</th>
                                <th>شماره فاکتور</th>
                                <th>تاریخ پرداخت</th>
                                <th>وضعیت</th>
                            </tr>
                        </thead>

                        <tbody>
                            {data?.length ? (
                                data.map((item) => (
                                    <tr key={item.id}>
                                        <td>{item.course?.title || item.groupName || "-"}</td>
                                        <td>{item.courseId || "-"}</td>
                                        <td>
                                            {Number(item.paid || item.Paid || 0).toLocaleString()} تومان
                                        </td>
                                        <td>{item.PaymentInvoiceNumber || "-"}</td>
                                        <td>
                                            {item.PeymentDate
                                                ? new Date(item.PeymentDate).toLocaleDateString("fa-IR")
                                                : "-"}
                                        </td>
                                        <td>
                                            {item.accept ? (
                                                <span className="badge bg-success">تأیید شده</span>
                                            ) : (
                                                <span className="badge bg-danger">رد شده</span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="text-center text-muted">
                                        داده‌ای یافت نشد
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>
            )}
        </div>
    );
}