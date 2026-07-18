import React from "react";
import { useNavigate } from "react-router-dom";
import {
    Card,
    CardHeader,
    CardBody,
    Button,
    Spinner,
    Badge,
} from "reactstrap";
import { useGetCourseGroup } from "../../../utility/hooks/useGetCourseGroup";

const CourseDetailGroupList = ({ courseId, teacherId }) => {
    const navigate = useNavigate();
    const { data, isLoading, error } = useGetCourseGroup(teacherId, courseId);

    return (
        <Card className="shadow-sm border-0">

            {/* HEADER */}
            <CardHeader className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">گروه‌های دوره</h5>

                <Button
                    size="sm"
                    color="primary"
                    onClick={() => navigate("/courseGroups")}
                >
                    + افزودن گروه
                </Button>
            </CardHeader>

            {/* BODY */}
            <CardBody>

                {/* LOADING */}
                {isLoading && (
                    <div className="text-center py-3">
                        <Spinner color="primary" />
                    </div>
                )}

                {/* ERROR */}
                {error && (
                    <div className="text-danger small">
                        خطا در دریافت گروه‌ها
                    </div>
                )}

                {/* EMPTY */}
                {!isLoading && data?.length === 0 && (
                    <div className="text-muted small">
                        هیچ گروهی ثبت نشده است
                    </div>
                )}

                {/* LIST */}
                <div className="d-flex flex-column gap-1">
                    {data?.map((group) => (
                        <div
                            key={group.id}
                            className="d-flex justify-content-between align-items-center p-2 border rounded"
                            style={{ background: "#fff" }}
                        >

                            <div className="d-flex align-items-center gap-2">
                                <img
                                    src={
                                        group.iconAddress && group.iconAddress !== "0"
                                            ? group.iconAddress
                                            : "/icons/courseLevelplaceholder.svg"
                                    }
                                    alt=""
                                    width={32}
                                    height={32}
                                    style={{ borderRadius: "8px", objectFit: "cover" }}
                                />

                                <div>
                                    <div className="fw-bold small">
                                        {group.groupName}
                                    </div>
                                    <div className="text-muted small">
                                        ظرفیت: {group.groupCapacity}
                                    </div>
                                </div>
                            </div>


                        </div>
                    ))}
                </div>

            </CardBody>
        </Card>
    );
};

export default CourseDetailGroupList;