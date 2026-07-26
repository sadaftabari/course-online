import React from "react";
import {
    Card,
    CardBody,
    CardHeader,
    Button,
    Badge,
} from "reactstrap";
import { Eye, Calendar, User } from "react-feather";
import { useNavigate } from "react-router-dom";

export default function CourseReserveTab({ courses = [] ,handleAcceptModal }) {
    const navigate = useNavigate();

    const formatDate = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString("fa-IR", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };


    

    return (
        <Card className="shadow-sm border-0">
            <CardHeader className="fw-bold">
                دوره‌های رزرو شده
            </CardHeader>

            <CardBody>
                {courses.length ? (
                    <div className="d-flex flex-column gap-3">
                        {courses.map((item) => (
                            <div
                                key={item.id}
                                className="border rounded-3 p-3 d-flex justify-content-between align-items-center flex-wrap gap-3"
                            >
                                <div className="flex-grow-1">
                                    <div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
                                        <h6 className="mb-0 fw-bold">
                                            {item.courseName}
                                        </h6>

                                        <Badge
                                            color={item.accept ? "success" : "warning"}
                                            pill
                                        >
                                            {item.accept
                                                ? "تایید شده"
                                                : "در انتظار تایید"}
                                        </Badge>
                                    </div>

                                    <div className="text-muted small d-flex flex-column gap-1">
                                        <div className="d-flex align-items-center gap-1">
                                            <User size={14} />
                                            <span>{item.studentName}</span>
                                        </div>

                                        <div className="d-flex align-items-center gap-1">
                                            <Calendar size={14} />
                                            <span>
                                                تاریخ رزرو:{" "}
                                                {formatDate(item.reserverDate)}
                                            </span>
                                        </div>

                                    </div>
                                </div>

                              
                                <Button
                                    color="primary"
                                    size="sm"
                                    className="d-flex align-items-center gap-1"
                                    onClick={() =>
                                        navigate(`/courseDetails/${item.courseId}`)
                                    }
                                >
                                    <Eye size={15} />
                                    مشاهده دوره
                                </Button>
                                {!item.accept && (<Button
                                    color="success"
                                    size="sm"
                                    className="d-flex align-items-center gap-1"
                               onClick={() => handleAcceptModal(item)}
                                >

                                    تایید
                                </Button>)}

                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-muted py-4">
                        هیچ دوره‌ای رزرو نشده است.
                    </div>
                )}
            </CardBody>
        </Card >
    );
}