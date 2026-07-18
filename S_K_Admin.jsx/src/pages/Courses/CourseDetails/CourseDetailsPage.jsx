import { useParams } from "react-router-dom";

import { useCourseById } from "../../../utility/hooks/useCourseById";
import CourseStatsSidebar from "./CourseStatsSidebar";
import CourseHeader from "./CourseHeader";
import { Main } from "./Main/Main";
import PaymentsSummary from "./PaymentsSummary";
import ComponentSpinner from "../../../@core/components/spinner/Loading-spinner";

export default function CourseDetailsPage() {
  const { id } = useParams();

  const { data, isLoading } = useCourseById(id);

  console.log("course data:", data);

  if (isLoading) return <ComponentSpinner/>;

  return (
    <div className="d-flex flex-column gap-2">

      {/* 🟢 HEADER */}
      <CourseHeader course={data} />

      {/* 🟡 MAIN + SIDEBAR */}
      <div className="row g-2">

        {/* MAIN CONTENT */}
        <div className="col-12 col-lg-9">
          <div className="p-2 rounded shadow-sm bg-theme-dark">
            <Main course={data} />
          </div>
        </div>

        {/* SIDEBAR */}
        <div className="col-12 col-lg-3">
          <CourseStatsSidebar course={data} />

        </div>

      </div>
    </div>
  );
}