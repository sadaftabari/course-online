import { useState } from "react";
import { Badge, Button, Card, CardImg, Input } from "reactstrap";
import EditCourseModal from "./EditCourseModal";
import DeleteCourseModal from "./Main/DeleteCourseModal";
import { useUpdateCourse } from "../../../utility/hooks/useUpdateCourse";
import { useDeleteCourse } from "../../../utility/hooks/useDeleteCourse";
import useCourseLevels from "../../../utility/hooks/useCourseLevels";
import { useStatusList } from "../../../utility/hooks/useStatusList";
import { useUpdateCourseStatus } from "../../../utility/hooks/useUpdateCourseStatus";
import {
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from "reactstrap";
import { SuccessModal } from "../SuccessModal";
export default function CourseHeader({ course }) {
  const [modal, setModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  const [dropdownOpen, setDropdownOpen] = useState(false);
const roles = localStorage.getItem("roles") || "";
const hasGodRole = roles.split(",").includes("god");

  const toggle = () => setDropdownOpen((prev) => !prev);
  const { mutate: updateCourse } = useUpdateCourse();
  const { mutate: deleteCourse } = useDeleteCourse();
  const {
    mutate: updateCoursestatus,
    isPending,
    isSuccess,
    isError,
  } = useUpdateCourseStatus();

  const { data: level } = useCourseLevels({
    pageNumber: 1,
    rowsOfPage: 1000,
  });


  const { data: status } = useStatusList();
  console.log("status", status);


  console.log("roles", roles);



  const currentLevel = level?.find(
    (item) => item.id === course?.courseLvlId
  );

  const handleModal = () => setModal(!modal);
  const handleDeleteModal = () => setDeleteModal(!deleteModal);

  const handleEditStatus = (statusId) => {


    console.log(111111111);
    updateCoursestatus({ StatusId: statusId, CourseId: course.courseId })
  };

  const handleDeleteCourse = () => {
    deleteCourse({
      id: course.courseId,
      active: false,
    });

    setDeleteModal(false);
  };
  const handleEditCourse = (values) => {


    const formData = new FormData();
    formData.append("Id", course.courseId);
    formData.append("Title", values.Title);
    formData.append("Describe", values.Describe);
    formData.append("MiniDescribe", values.MiniDescribe);
    formData.append("Capacity", Number(values.Capacity));
    formData.append("CourseTypeId", values.CourseTypeId);
    formData.append("SessionNumber", values.SessionNumber);
    formData.append("CurrentCoursePaymentNumber", Number(values.CurrentCoursePaymentNumber));
    formData.append("TremId", values.TremId);
    formData.append("ClassId", values.ClassId);
    formData.append("CourseLvlId", values.CourseLvlId);
    formData.append("TeacherId", values.TeacherId);
    formData.append("Cost", Number(values.Cost));
    formData.append("UniqeUrlString", values.UniqeUrlString);
    formData.append("StartTime", values.StartTime);
    formData.append("EndTime", values.EndTime);
    formData.append("GoogleSchema", values.GoogleSchema);
    formData.append("GoogleTitle", values.GoogleTitle);
    formData.append("ShortLink", values.ShortLink);

    // تصمیم اینکه عکس جدید فرستاده بشه یا آدرس فعلی حفظ بشه، الان تو EditCourseModal گرفته میشه
    if (values.inputFile instanceof File) {
      formData.append("Image", values.inputFile);
    } else {
      formData.append("ImageAddress", values.ImageAddress || "");
    }

    updateCourse(formData);
    handleModal()
  };
  return (
    <>
      <Card className="shadow-sm border-0 mb-2">

        {/* IMAGE HEADER */}
        <div className="position-relative">
          <CardImg
            src={course?.imageAddress || "/icons/courseLevelplaceholder.svg"}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/icons/courseLevelplaceholder.svg";
            }}
            style={{
              height: "490px",
              objectFit: "cover",
            }}
          />

          {/* overlay badges */}
          <div className="position-absolute top-0 start-0 p-2 d-flex gap-1">
            <Badge title=" وضعیت" color="dark" className="bg-opacity-75">
              {course?.statusName}
            </Badge>

            <Badge title="سطح" color="info" className="bg-opacity-75">
              {currentLevel?.levelName || "سطح نامشخص"}
            </Badge>
          </div>
        </div>

        {/* BODY */}
        <div className="p-3 d-flex justify-content-between align-items-start">

          {/* LEFT */}
          <div className="flex-grow-1">

            {/* Header */}
            <div className="d-flex justify-content-between align-items-start">

              <h4 className="mb-1 fw-bold">
                {course?.title}
              </h4>

              <button
                onClick={() => setSuccessModalOpen(true)}
                className="btn btn-outline-primary btn-sm d-flex align-items-center gap-1 me-2"
              >
                <i className="bx bx-plus"></i>
                افزودن تکنولوژی
              </button>

            </div>

            {/* Techs */}
            <div className="d-flex flex-wrap gap-1 mt-2">
              {course?.courseTeches?.length ? (
                course.courseTeches.map((t, i) => (
                  <Badge key={i} color="primary" pill>
                    {t}
                  </Badge>
                ))
              ) : (
                <span className="text-muted small">بدون تکنولوژی</span>
              )}
            </div>

          </div>

          {/* RIGHT ACTIONS */}
          <div className="d-flex gap-2">
            <Dropdown isOpen={dropdownOpen} toggle={toggle}>
              <DropdownToggle
                color="primary"
                size="sm"
                caret
                disabled={isPending}
              >
                {isPending ? "در حال بروزرسانی..." : course?.statusName}
              </DropdownToggle>
              <DropdownMenu
                style={{
                  maxHeight: "200px",
                  overflowY: "auto",
                }}
              >
                {status?.map((item) => (
                  <DropdownItem
                    key={item.id}
                    disabled={isPending}
                    onClick={() => handleEditStatus(item.id)}
                  >
                    {item.statusName}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>

            <Button
              color="primary"
              size="sm"
              onClick={handleModal}
            >
              Edit
            </Button>


   <span title={!hasGodRole ? "شما دسترسی حذف این مورد را ندارید." : ""}>
  <Button
    color="danger"
    size="sm"
    onClick={handleDeleteModal}
    disabled={!hasGodRole}
  >
    Delete
  </Button>
</span>
          </div>
        </div>

        <EditCourseModal
          open={modal}
          handleModal={handleModal}
          handleEditCourse={handleEditCourse}
          course={course}
        />

        <DeleteCourseModal
          open={deleteModal}
          handleModal={handleDeleteModal}
          handleDeleteCourse={handleDeleteCourse}
          course={course}
        />
      </Card>
      <SuccessModal successModalOpen={successModalOpen} setSuccessModalOpen={setSuccessModalOpen} CourseId={course?.courseId} />
    </>
  );
}