import React from "react";
import { Card, CardBody, CardHeader, Button, Spinner } from "reactstrap";
import { Eye } from "react-feather";
import { useNavigate } from "react-router-dom";

export default function CourseListTab({ courses,courseLosding }) {
  const navigate = useNavigate();

 if (courseLosding) return <Spinner/>;
  return (
    <Card className="shadow-sm border-0">
      <CardHeader>دوره‌های ثبت‌نام شده</CardHeader>

      <CardBody>
        {courses?.length ? (
          <div className="d-flex flex-column gap-2">
            {courses.map((item) => (
              <div
                key={item.id}
                className="d-flex justify-content-between align-items-center border rounded p-2"
              >
                <div>
                  <div className="fw-bold">
                    {item.title ||"-" }
                  </div>
                 
                </div>

                <Button
                  size="sm"
                  color="primary"
                  className="d-flex align-items-center gap-1"
                  onClick={() => navigate(`/courseDetails/${item.courseId}`)}
                >
                  <Eye size={14} />
                  مشاهده
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="mb-0 text-muted">هیچ دوره‌ای ثبت نشده است</p>
        )}
      </CardBody>
    </Card>
  );
}