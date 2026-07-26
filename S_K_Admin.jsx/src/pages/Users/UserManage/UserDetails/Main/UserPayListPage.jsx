import React, { useMemo, useState } from "react";
import { useUserPayList } from "../../../../../utility/hooks/useUserPayList";
import { Spinner } from "reactstrap";
import CustomSelect from "./Customselect ";

export default function UserPayListPage({ studentId }) {
    const [courseId, setCourseId] = useState("");

    const { data, isLoading, error } = useUserPayList({
        StudentId: studentId,
        CourseId: courseId || undefined,
    });

    const { data: allPayments } = useUserPayList({
        StudentId: studentId,
    });

    const totalPay = useMemo(() => {
        return (data || []).reduce((sum, item) => {
            if (item.accept) {
                return sum + Number(item.paid || item.Paid || 0);
            }
            return sum;
        }, 0);
    }, [data]);

    const courseOptions = useMemo(() => {
        if (!allPayments) return [];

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

    const selectOptions = useMemo(
        () => [
            { value: "", label: "همه دوره‌ها" },
            ...courseOptions.map((course) => ({
                value: course.id,
                label: course.title,
            })),
        ],
        [courseOptions]
    );

    const formatDate = (dateStr) => {
        return dateStr ? new Date(dateStr).toLocaleDateString("fa-IR") : "-";
    };

    const formatMoney = (amount) => {
        return `${Number(amount || 0).toLocaleString()} تومان`;
    };

    return (
        <div className="container-fluid container-md mt-4 px-3 px-md-4 overflow-x-hidden">
            {/* Title + Total */}
            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2 mb-4">
                <h4 className="fw-bold mb-0">لیست پرداخت‌های کاربر</h4>
                <h5 className="mb-0">
                    مجموع پرداخت‌ها:{" "}
                    <span className="text-success">{formatMoney(totalPay)}</span>
                </h5>
            </div>

            {/* Filter */}
            <div className="row mb-3 g-2">
                <div className="col-12 col-sm-6 col-md-4 col-lg-3">
                    <CustomSelect
                        options={selectOptions}
                        value={courseId}
                        onChange={setCourseId}
                        placeholder="همه دوره‌ها"
                    />
                </div>
            </div>

            {/* Loading */}
            {isLoading && (
                <div className="text-center my-4">
                    <Spinner />
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="alert alert-danger">خطا در دریافت اطلاعات</div>
            )}

            {!isLoading && !error && (
                <>
                    {/* Desktop / tablet: table */}
                    <div className="table-responsive d-none d-md-block">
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
                                            <td>{formatMoney(item.paid || item.Paid)}</td>
                                            <td>{item.PaymentInvoiceNumber || "-"}</td>
                                            <td>{formatDate(item.PeymentDate)}</td>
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

                    {/* Mobile: stacked cards */}
                    <div className="d-md-none">
                        {data?.length ? (
                            <div className="d-flex flex-column gap-3">
                                {data.map((item) => (
                                    <div
                                        key={item.id}
                                        className="card shadow-sm"
                                    >
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between align-items-start mb-2">
                                                <h6 className="card-title mb-0 fw-bold">
                                                    {item.course?.title || item.groupName || "-"}
                                                </h6>
                                                {item.accept ? (
                                                    <span className="badge bg-success">تأیید شده</span>
                                                ) : (
                                                    <span className="badge bg-danger">رد شده</span>
                                                )}
                                            </div>

                                            <dl className="row mb-0 small">
                                                <dt className="col-5 text-muted fw-normal">کد دوره</dt>
                                                <dd className="col-7 mb-1">{item.courseId || "-"}</dd>

                                                <dt className="col-5 text-muted fw-normal">مبلغ پرداختی</dt>
                                                <dd className="col-7 mb-1 text-success">
                                                    {formatMoney(item.paid || item.Paid)}
                                                </dd>

                                                <dt className="col-5 text-muted fw-normal">شماره فاکتور</dt>
                                                <dd className="col-7 mb-1">
                                                    {item.PaymentInvoiceNumber || "-"}
                                                </dd>

                                                <dt className="col-5 text-muted fw-normal">تاریخ پرداخت</dt>
                                                <dd className="col-7 mb-0">
                                                    {formatDate(item.PeymentDate)}
                                                </dd>
                                            </dl>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center text-muted py-4">داده‌ای یافت نشد</div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}