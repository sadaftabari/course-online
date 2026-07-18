import { useParams } from "react-router-dom";

import useUserDetails from "../../../../utility/hooks/useUserDetails";
import UserStatsSidebar from "./UserStatsSidebar";
import UserHeader from "./UserHeader";
import { Main } from "./Main/Main";
import { Spinner } from "reactstrap";

export default function UserDetailsPage() {
  const { id } = useParams();

  const { data, isLoading, isError } = useUserDetails(id);
  

  // 🔥 LOADING STATE
  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "60vh" }}>
        <Spinner color="primary" />
        <span className="ms-2">در حال دریافت اطلاعات کاربر...</span>
      </div>
    );
  }

  // 🔥 ERROR STATE (مثلاً اینترنت قطع)
  if (isError || !data) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center" style={{ height: "60vh" }}>
        <h5 className="text-danger mb-2">خطا در دریافت اطلاعات</h5>
        <p className="text-muted">
          اینترنت قطع است یا کاربر پیدا نشد
        </p>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column gap-2">

      {/* 🟢 HEADER */}
      <UserHeader user={data} />

      {/* 🟡 MAIN + SIDEBAR */}
      <div className="row g-2">

        {/* MAIN */}
        <div className="col-12 col-lg-9">
          <div className="p-2 rounded shadow-sm bg-theme-dark">
            <Main user={data} />
          </div>
        </div>

        {/* SIDEBAR */}
        <div className="col-12 col-lg-3">
          <UserStatsSidebar user={data} />
        </div>

      </div>
    </div>
  );
}